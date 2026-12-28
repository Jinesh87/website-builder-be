# frozen_string_literal: true
require 'json'
require 'digest'
require 'base64'
require 'fileutils'
require 'uri'
require 'time'

module ByteZora
  module SketchUpQR
    ROOT = File.dirname(__FILE__) unless defined?(ROOT)
    MM_PER_INCH = 25.4

    # Reads the model's panels (every visible group or component with faces) and builds a release: the 3D viewer
    # (index.html, which also prints the QR labels), assembly.json, a panel size list and a README.
    class Exporter
      attr_reader :warnings, :panels
      def initialize(model)
        @model = model
        @warnings = []
        @panels = []
        @ids = {}
      end

      def instance?(entity)
        entity.is_a?(Sketchup::ComponentInstance) || entity.is_a?(Sketchup::Group)
      end

      def visible?(ent)
        !(ent.respond_to?(:hidden?) && ent.hidden?) &&
          !(ent.respond_to?(:layer) && ent.layer && !ent.layer.visible?)
      end

      def stable_key(ent)
        if ent.respond_to?(:persistent_id)
          ent.persistent_id.to_s
        else
          @unstable = true
          ent.entityID.to_s
        end
      end

      def label(ent)
        n = ent.name.to_s.strip
        n = ent.definition.name.to_s.strip if n.empty? && ent.respond_to?(:definition)
        n.empty? ? 'Assembly ' + stable_key(ent) : n
      end

      def material_name(mat)
        mat ? mat.display_name.to_s : ''
      end

      def collect(selection_only = false, cabinet_level = 'nearest')
        @cabinet_level = cabinet_level.to_s
        raise 'Close component editing mode before exporting. Select whole cabinets at the model root.' if @model.active_path && !@model.active_path.empty?
        roots = selection_only ? @model.selection.to_a : @model.entities.to_a
        selected = roots.select { |ent| instance?(ent) && visible?(ent) }
        raise 'No visible groups/components found. Make each physical panel a component or group.' if selected.empty?
        if roots.any? { |ent| ent.is_a?(Sketchup::Face) && visible?(ent) }
          @warnings << 'Loose root faces were skipped. Group every physical panel before release.'
        end
        selected.each { |ent| walk(ent, Geom::Transformation.new, [], [], nil) }
        raise 'No visible faces found in selected components.' if @panels.empty?
        @warnings << 'Panels without a cabinet parent are grouped together. Group each box in SketchUp for separate cabinet views.' if @panels.any? { |part| part[:cabinet_id] == 'root' }
        @warnings << 'This CAD version lacks persistent IDs. Re-export IDs may change between sessions.' if @unstable
        @warnings << 'Dimensions are modeled overall extents along local component axes, not verified raw cutting dimensions.'
        @warnings << 'Edge-band reductions, grain direction and drilling data require separate verification before production.'
        @panels
      end

      def walk(ent, parent_transform, path, names, inherited_material)
        return unless visible?(ent)
        node_path = path + [stable_key(ent)]
        node_names = names + [label(ent)]
        transform = parent_transform * ent.transformation
        material = ent.material || inherited_material
        children = ent.definition.entities.to_a
        faces = children.select { |e| e.is_a?(Sketchup::Face) && visible?(e) }
        nested = children.select { |e| instance?(e) && visible?(e) }
        unless faces.empty?
          @warnings << "Mixed geometry and nested parts in #{node_names.join(' / ')}. Confirm the exported panel boundary." unless nested.empty?
          add_panel(ent, faces, transform, node_path, node_names, material)
        end
        nested.each { |e| walk(e, transform, node_path, node_names, material) }
      end

      def point_mm(point, transform)
        p = point.transform(transform)
        [p.x, p.y, p.z].map { |x| (x.to_f * MM_PER_INCH).round(4) }
      end

      def add_panel(ent, faces, transform, path, names, material)
        all_local = []
        vertices = []
        index = {}
        triangles = []
        edges = []
        edge_ids = {}
        materials = []
        vertex_index = lambda do |pt|
          xyz = point_mm(pt, transform)
          index[xyz] ||= begin
            vertices << xyz
            vertices.length - 1
          end
        end
        faces.each do |face|
          fm = face.material || material
          bm = face.back_material || material
          materials += [material_name(fm), material_name(bm)].reject(&:empty?)
          mesh = face.mesh(0)
          local = mesh.points
          all_local.concat(local)
          local_indices = local.map { |pt| vertex_index.call(pt) }
          mesh.polygons.each do |poly|
            ids = poly.map { |i| local_indices[i.abs - 1] }
            next if ids.length < 3
            # Face.mesh returns the triangulation, including cutouts.
            (1...(ids.length - 1)).each { |k| triangles.concat([ids[0], ids[k], ids[k + 1]]) }
          end
          face.edges.each do |e|
            next if e.soft? || e.hidden?
            eid = e.entityID
            next if edge_ids[eid]
            edge_ids[eid] = true
            edges.concat([vertex_index.call(e.start.position), vertex_index.call(e.end.position)])
          end
        end
        return if triangles.empty?
        axes = [transform.xaxis, transform.yaxis, transform.zaxis]
        scales = axes.map { |a| a.length.to_f }
        shear = scales.any? { |v| v < 1e-9 } ||
          [[0,1],[0,2],[1,2]].any? { |a,b| axes[a].dot(axes[b]).abs > scales[a]*scales[b]*1e-5 }
        coord = all_local.map { |pt| [pt.x.to_f, pt.y.to_f, pt.z.to_f] }
        model_dimensions = (0..2).map { |i| (coord.map { |v| v[i] }.max - coord.map { |v| v[i] }.min) * scales[i] * MM_PER_INCH }
        sorted = model_dimensions.sort.reverse
        panel_id = 'P-' + Digest::SHA256.hexdigest(path.join('/'))[0, 12].upcase
        raise "Duplicate panel ID: #{panel_id}" if @ids[panel_id]
        @ids[panel_id] = true
        @warnings << "#{names.last}: sheared or collapsed axes. Dimensions omitted; check in SketchUp." if shear
        @warnings << "#{names.last}: zero or near-zero thickness. Check if this is a physical panel." if !shear && sorted.last < 0.1
        @warnings << "#{names.last}: material unspecified." if materials.empty?
        if !shear && sorted.last >= 0.1 && sorted.last > sorted[1]*0.35
          @warnings << "#{names.last}: block-like geometry; confirm this is one manufactured panel."
        end
        parent_depth = path.length - 1
        depth = @cabinet_level == 'nearest' ? parent_depth : [@cabinet_level.to_i, parent_depth].min
        depth = parent_depth if depth < 0
        @panels << {
          id: panel_id, name: names.last, path: names, instance_path: path,
          cabinet: depth > 0 ? names[0,depth].join(' / ') : 'Ungrouped panels',
          cabinet_id: depth > 0 ? path[0,depth].join('/') : 'root',
          dimensions_mm: shear ? nil : sorted.map { |v| v.round(2) },
          axis_dimensions_mm: shear ? nil : model_dimensions.map { |v| v.round(2) },
          axis_vectors: shear ? nil : axes.map.with_index { |a,i| [a.x.to_f,a.y.to_f,a.z.to_f].map { |v| v/scales[i] } },
          vertices: vertices, triangles: triangles, edges: edges,
          materials: materials.uniq.sort, material: material_name(material),
          raw_cut_mm: nil, edge_band: nil, cut_status: 'REVIEW REQUIRED'
        }
      end

      NAME = /\A[a-zA-Z0-9_-]{1,48}\z/
      REVISION = /\A[a-zA-Z0-9_-]{1,24}\z/

      # The release files, { 'index.html' => bytes, ... }, for one revision. brand = { name:, logo: data URL or nil }.
      def release_files(project, revision, brand)
        raise 'Enter a job name using letters, numbers, underscores or hyphens (up to 48).' unless project.to_s =~ NAME
        raise 'The revision can only use letters, numbers, underscores or hyphens.' unless revision.to_s =~ REVISION
        raise 'No panels collected.' if @panels.empty?
        folder = "#{project}-#{revision}"
        data = { schema: 1, project: project, revision: revision, model: File.basename(@model.path.to_s),
                 created_at: Time.now.utc.iso8601, units: 'mm', viewer_url: '', warnings: @warnings.uniq, panels: @panels }
        json = JSON.generate(data)
        files = {}
        files['assembly.json'] = json
        files['panel-schedule-review.csv'] = panel_csv
        files['index.html'] = viewer_html(json, brand)
        files['README.txt'] = readme(folder)
        [folder, files]
      end

      # Saves the release in a new folder under parent; never overwrites one that is there. Returns the folder path.
      def save(parent, project, revision, brand)
        folder, files = release_files(project, revision, brand)
        location = File.join(parent, folder)
        n = 1
        while File.exist?(location)
          n += 1
          location = File.join(parent, "#{folder}-copy#{n}")
        end
        FileUtils.mkdir_p(location)
        files.each { |name, bytes| File.binwrite(File.join(location, name), bytes) }
        location
      end

      def panel_csv
        out = csv_line(['Panel ID','Panel','Cabinet / assembly','Model L mm','Model W mm','Model T mm','Materials','Raw cut L mm','Raw cut W mm','Edge band','Status'])
        @panels.each do |part|
          dims = part[:dimensions_mm] || [nil,nil,nil]
          out += csv_line([part[:id], csv_safe(part[:name]), csv_safe(part[:cabinet]), *dims, csv_safe(part[:materials].join(' | ')), nil, nil, nil, part[:cut_status]])
        end
        out
      end

      def viewer_html(json, brand)
        html = File.read(File.join(ROOT, 'viewer.html'), encoding: 'UTF-8')
        name = brand[:name].to_s.empty? ? 'SketchUp QR' : brand[:name].to_s
        header = if brand[:logo]
          %(<img src="#{brand[:logo]}" id="brand" alt="#{escape(name)}">)
        else
          %(<b id="brand" style="font-size:17px">#{escape(name)}</b>)
        end
        html = html.sub('<img src="%%LOGO_SRC%%" id="brand" alt="%%BRAND%%">') { header }
        html = html.sub('%%TITLE%%') { escape("#{name} - SketchUp QR") }
        # The website's colours (from our server); a neutral dark grey when not connected.
        colors = { 'C_BRAND' => brand[:color], 'C_ON' => brand[:on_color], 'C_TEXT' => brand[:text_color] }
        defaults = { 'C_BRAND' => '#1f2937', 'C_ON' => '#ffffff', 'C_TEXT' => '#1f2937' }
        colors.each do |key, value|
          value = defaults[key] unless value.to_s =~ /\A#[0-9a-fA-F]{6}\z/
          html = html.gsub("%%#{key}%%") { value }
        end
        html.sub('/*ASSEMBLY_DATA*/') { json.gsub('<') { '\u003c' }.gsub('>') { '\u003e' }.gsub('&') { '\u0026' } }
      end

      def readme(folder)
        "SketchUp QR #{VERSION}\nRelease #{folder}\nPanels: #{@panels.length}\n\n" \
          "Open index.html in a browser. QR links open the matching cabinet; use Whole project to see all cabinets.\n" \
          "Upload releases with the extension's Upload button, so each one gets its own secret link and the labels open it.\n\n" \
          "Panel schedule is REVIEW ONLY: modelled sizes, no raw cut or edge-band reductions. Verify before manufacturing.\n\n" \
          "Warnings:\n" + @warnings.uniq.map { |w| "- #{w}" }.join("\n")
      end

      def escape(text)
        text.to_s.gsub('&', '&amp;').gsub('<', '&lt;').gsub('>', '&gt;').gsub('"', '&quot;')
      end

      def csv_line(row)
        row.map { |v| '"' + v.to_s.gsub('"','""') + '"' }.join(',') + "\r\n"
      end

      def csv_safe(v)
        v = v.to_s
        v =~ /\A[=+\-@\t\r]/ ? "'" + v : v
      end
    end
  end
end
