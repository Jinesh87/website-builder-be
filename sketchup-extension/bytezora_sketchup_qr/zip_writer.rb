# frozen_string_literal: true
require 'zlib'

module ByteZora
  module SketchUpQR
    # Builds a .zip in memory (deflated), since SketchUp's Ruby has no zip library.
    module ZipWriter
      module_function

      # files: { 'folder/index.html' => bytes, ... } → zip bytes.
      def build(files)
        out = String.new(encoding: Encoding::BINARY)
        central = String.new(encoding: Encoding::BINARY)
        time, date = dos_time(Time.now)
        files.each do |name, data|
          data = data.to_s.b
          path = name.to_s.b
          crc = Zlib.crc32(data)
          deflater = Zlib::Deflate.new(Zlib::DEFAULT_COMPRESSION, -Zlib::MAX_WBITS)
          packed = deflater.deflate(data, Zlib::FINISH)
          deflater.close
          offset = out.bytesize
          # Bit 11: the name is UTF-8.
          out << [0x04034b50, 20, 0x0800, 8, time, date, crc, packed.bytesize, data.bytesize, path.bytesize, 0].pack('VvvvvvVVVvv')
          out << path << packed
          central << [0x02014b50, 20, 20, 0x0800, 8, time, date, crc, packed.bytesize, data.bytesize, path.bytesize, 0, 0, 0, 0, 0, offset].pack('VvvvvvvVVVvvvvvVV')
          central << path
        end
        start = out.bytesize
        out << central
        out << [0x06054b50, 0, 0, files.size, files.size, central.bytesize, start, 0].pack('VvvvvVVv')
        out
      end

      def dos_time(t)
        [(t.hour << 11) | (t.min << 5) | (t.sec / 2), ((t.year - 1980) << 9) | (t.month << 5) | t.day]
      end
    end
  end
end
