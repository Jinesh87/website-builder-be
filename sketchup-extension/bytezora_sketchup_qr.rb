require 'sketchup.rb'
require 'extensions.rb'
require_relative 'bytezora_sketchup_qr/version'

module ByteZora
  module SketchUpQR
    unless file_loaded?(__FILE__)
      extension = SketchupExtension.new('SketchUp QR', 'bytezora_sketchup_qr/main')
      extension.description = 'Upload cabinet panels to your website and print a QR label for every panel, so installers can scan and see where it goes.'
      extension.version = VERSION
      extension.creator = 'ByteZora'
      extension.copyright = '2026 ByteZora'
      Sketchup.register_extension(extension, true)
      file_loaded(__FILE__)
    end
  end
end
