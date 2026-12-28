# frozen_string_literal: true
require 'sketchup.rb'
require 'json'
require_relative 'version'
require_relative 'exporter'
require_relative 'zip_writer'
require_relative 'api'

module ByteZora
  module SketchUpQR
    SETTINGS = 'ByteZoraSketchUpQR'

    # The saved code. A download comes with its own code: the first time it opens, that code is used (also over a code
    # saved by an older download). After Disconnect it isn't used again, so a pasted code can take its place.
    def self.code
      built_in = CONNECT_CODE.to_s
      if built_in.start_with?('skq_') && Sketchup.read_default(SETTINGS, 'built_in_used', '').to_s != built_in
        Sketchup.write_default(SETTINGS, 'built_in_used', built_in)
        Sketchup.write_default(SETTINGS, 'code', built_in)
      end
      Sketchup.read_default(SETTINGS, 'code', '').to_s
    end

    def self.send_js(name, value)
      @dialog.execute_script("#{name}(#{JSON.generate(value)})") if @dialog && @dialog.visible?
    end

    def self.report(message, ok, url = nil)
      send_js('report', { message: message, ok: ok, url: url })
    end

    # Asks the server who the code belongs to and shows it in the window.
    def self.refresh(code = self.code)
      if code.empty?
        send_js('showState', { connected: false, version: VERSION })
        return
      end
      Api.new(code).me do |ok, data|
        if ok
          Sketchup.write_default(SETTINGS, 'code', code)
          @site = data
          send_js('showState', { connected: true, version: VERSION, website: data['website'], latest: data['latestVersion'], download: data['downloadUrl'] })
        else
          send_js('showState', { connected: false, version: VERSION, error: data })
        end
      end
    end

    def self.collect(options)
      exporter = Exporter.new(Sketchup.active_model)
      exporter.collect(options['selection'] == true, options['cabinet_level'])
      exporter
    end

    # The website's name and logo for the viewer and labels; no logo if it can't be fetched.
    def self.with_brand(api)
      site = @site || {}
      name = site['brand'] || site['website']
      api.picture(site['logoUrl']) do |logo|
        yield({ name: name, logo: logo, color: site['color'], on_color: site['onColor'], text_color: site['textColor'] })
      end
    end

    def self.upload(options)
      exporter = collect(options)
      project = options['project'].to_s.strip
      raise 'Enter a job name using letters, numbers, underscores or hyphens (up to 48).' unless project =~ Exporter::NAME
      api = Api.new(code)
      report("Found #{exporter.panels.length} panels. Uploading…", true)
      api.next_revision(project) do |ok, data|
        next report(data, false) unless ok
        with_brand(api) do |brand|
          begin
            folder, files = exporter.release_files(project, data['revision'], brand)
            zip = ZipWriter.build(files.map { |name, bytes| ["#{folder}/#{name}", bytes] }.to_h)
            api.upload("#{folder}.zip", zip, options['note']) do |done, result|
              next report(result, false) unless done
              notes = exporter.warnings.uniq.length
              report("Uploaded #{result['revision']} with #{result['panelCount']} panels#{notes > 0 ? " (#{notes} things to check)" : ''}. Its label sheet opens in your browser, ready to print.", true, result['url'])
              UI.openURL("#{result['url']}?labels=1")
            end
          rescue StandardError => e
            report(e.message, false)
          end
        end
      end
    end

    def self.save(options)
      exporter = collect(options)
      parent = UI.select_directory(title: 'Choose where to save the release')
      return report('Not saved.', false) unless parent
      finish = lambda do |brand|
        location = exporter.save(parent, options['project'].to_s.strip, 'R01', brand)
        report("Saved #{exporter.panels.length} panels to #{location}", true)
        path = File.join(location, 'index.html').tr('\\', '/')
        UI.openURL('file://' + URI::DEFAULT_PARSER.escape(path.start_with?('/') ? path : "/#{path}"))
      end
      code.empty? ? finish.call({ name: nil, logo: nil }) : with_brand(Api.new(code)) { |brand| finish.call(brand) }
    end

    def self.guard
      yield
    rescue StandardError => e
      report(e.message, false)
      puts("SketchUp QR: #{e.class}: #{e.message}\n#{e.backtrace.join("\n")}")
    end

    def self.open_dashboard
      if @dialog && @dialog.visible?
        @dialog.bring_to_front
        return
      end
      unless defined?(UI::HtmlDialog) && defined?(Sketchup::Http::Request)
        UI.messagebox('SketchUp QR needs SketchUp 2017 or newer.')
        return
      end
      @dialog = UI::HtmlDialog.new(dialog_title: 'SketchUp QR', preferences_key: SETTINGS, scrollable: true, resizable: true,
                                   width: 560, height: 720, style: UI::HtmlDialog::STYLE_DIALOG)
      @dialog.set_file(File.join(ROOT, 'dashboard.html'))
      @dialog.add_action_callback('ready') do |_context|
        model = Sketchup.active_model
        suggested = File.basename(model.path.to_s, '.skp').gsub(/[^a-zA-Z0-9_-]+/, '-').gsub(/\A-+|-+\z/, '')[0, 48]
        send_js('setProject', suggested)
        refresh
      end
      @dialog.add_action_callback('connect') { |_context, value| refresh(value.to_s.strip) }
      @dialog.add_action_callback('disconnect') do |_context|
        Sketchup.write_default(SETTINGS, 'code', '')
        @site = nil
        refresh('')
      end
      @dialog.add_action_callback('upload') { |_context, options| guard { upload(JSON.parse(options)) } }
      @dialog.add_action_callback('save') { |_context, options| guard { save(JSON.parse(options)) } }
      @dialog.add_action_callback('open_url') { |_context, url| UI.openURL(url.to_s) if url.to_s =~ %r{\Ahttps?://} }
      @dialog.show
    end

    unless file_loaded?(__FILE__)
      cmd = UI::Command.new('SketchUp QR') { open_dashboard }
      cmd.small_icon = File.join(ROOT, 'icon24.png')
      cmd.large_icon = File.join(ROOT, 'icon32.png')
      cmd.tooltip = 'SketchUp QR'
      cmd.status_bar_text = 'Upload panels to your website and print QR labels.'
      cmd.menu_text = 'SketchUp QR'
      UI.menu('Plugins').add_item(cmd)
      toolbar = UI::Toolbar.new('SketchUp QR')
      toolbar.add_item(cmd)
      toolbar.restore
      file_loaded(__FILE__)
    end
  end
end
