# frozen_string_literal: true
require 'json'
require 'securerandom'
require 'base64'
require 'uri'

module ByteZora
  module SketchUpQR
    # Talks to the SketchUp QR app on our server with the website's connect code. Calls are asynchronous inside
    # SketchUp (Sketchup::Http keeps SketchUp responsive); outside it (tests) they use Net::HTTP. Every callback gets
    # (ok, data or error message).
    class Api
      def initialize(code, base = API_URL)
        @code = code.to_s.strip
        @base = base.to_s.sub(%r{/+\z}, '')
        @pending = []
      end

      # { website:, brand:, logoUrl:, latestVersion:, downloadUrl: }
      def me(&done)
        call(:get, '/me', nil, nil, &done)
      end

      # { revision: 'R03' }: the next revision of the job, so a new upload never replaces one with printed labels.
      def next_revision(project, &done)
        call(:get, "/next-revision?project=#{URI.encode_www_form_component(project)}", nil, nil, &done)
      end

      # { url:, revision:, panelCount: }
      def upload(zip_name, zip_bytes, note, &done)
        boundary = "----SketchUpQR#{SecureRandom.hex(12)}"
        body = String.new(encoding: Encoding::BINARY)
        unless note.to_s.strip.empty?
          body << "--#{boundary}\r\nContent-Disposition: form-data; name=\"note\"\r\n\r\n".b << note.to_s.strip[0, 300].b << "\r\n".b
        end
        body << "--#{boundary}\r\nContent-Disposition: form-data; name=\"file\"; filename=\"#{zip_name}\"\r\nContent-Type: application/zip\r\n\r\n".b
        body << zip_bytes.b << "\r\n--#{boundary}--\r\n".b
        call(:post, '/releases', body, "multipart/form-data; boundary=#{boundary}", &done)
      end

      # A picture as a data URL (for the website's logo), or nil. No connect code is sent to other addresses.
      def picture(url, &done)
        return done.call(nil) unless url.to_s =~ %r{\Ahttps?://}
        send_request(:get, url, {}, nil) do |status, headers, body|
          pair = headers.find { |key, _| key.to_s.downcase == 'content-type' }
          type = pair ? pair.last.to_s.split(';').first.to_s : ''
          ok = status == 200 && type.start_with?('image/') && body && body.bytesize < 1_500_000
          done.call(ok ? "data:#{type};base64,#{Base64.strict_encode64(body)}" : nil)
        end
      end

      private

      def call(method, path, body, type, &done)
        headers = { 'Authorization' => "Bearer #{@code}", 'X-SketchUp-QR-Version' => VERSION, 'Accept' => 'application/json' }
        headers['Content-Type'] = type if type
        send_request(method, "#{@base}/api/production-connect#{path}", headers, body) do |status, _headers, text|
          data = begin
            JSON.parse(text.to_s)
          rescue JSON::ParserError
            {}
          end
          if status.between?(200, 299)
            done.call(true, data)
          else
            message = data.is_a?(Hash) && data['error'].is_a?(Hash) ? data['error']['message'] : nil
            message ||= status.zero? ? "Can't reach #{@base}. Check the internet connection." : "The server answered #{status}."
            done.call(false, message)
          end
        end
      end

      def send_request(method, url, headers, body, &done)
        if defined?(Sketchup::Http::Request)
          request = Sketchup::Http::Request.new(url, method == :post ? Sketchup::Http::POST : Sketchup::Http::GET)
          request.headers = headers
          request.body = body if body
          # Kept until it finishes: a request that is garbage-collected is cancelled.
          @pending << request
          request.start do |req, response|
            @pending.delete(req)
            done.call(response ? response.status_code.to_i : 0, response ? response.headers.to_h : {}, response ? response.body : nil)
          end
        else
          net_request(method, url, headers, body, &done)
        end
      end

      def net_request(method, url, headers, body)
        require 'net/http'
        uri = URI.parse(url)
        http = Net::HTTP.new(uri.host, uri.port)
        http.use_ssl = uri.scheme == 'https'
        http.read_timeout = 120
        req = method == :post ? Net::HTTP::Post.new(uri) : Net::HTTP::Get.new(uri)
        headers.each { |key, value| req[key] = value }
        req.body = body if body
        res = http.request(req)
        yield res.code.to_i, res.to_hash.transform_values { |v| v.join(', ') }, res.body
      rescue StandardError
        yield 0, {}, nil
      end
    end
  end
end
