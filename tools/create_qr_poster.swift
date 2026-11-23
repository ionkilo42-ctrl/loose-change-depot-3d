import AppKit
import CoreImage
import CoreImage.CIFilterBuiltins
import Foundation
import Vision

let targetURL = "https://play.loosechangedepot.getlanternline.com/"
let outputDir = URL(fileURLWithPath: CommandLine.arguments.dropFirst().first ?? "brand-assets/qr", isDirectory: true)
try FileManager.default.createDirectory(at: outputDir, withIntermediateDirectories: true)

let filter = CIFilter.qrCodeGenerator()
filter.message = Data(targetURL.utf8)
filter.correctionLevel = "H"
guard let code = filter.outputImage else { fatalError("Core Image could not generate the QR code") }
let extent = code.extent.integral
let side = Int(extent.width)
guard side == Int(extent.height), side > 0 else { fatalError("Unexpected QR matrix dimensions: \(extent)") }
let context = CIContext(options: [.useSoftwareRenderer: true])
var rgba = [UInt8](repeating: 0, count: side * side * 4)
let colorSpace = CGColorSpaceCreateDeviceRGB()
context.render(code, toBitmap: &rgba, rowBytes: side * 4, bounds: extent, format: .RGBA8, colorSpace: colorSpace)
var matrix = [[Bool]](repeating: [Bool](repeating: false, count: side), count: side)
for y in 0..<side {
    for x in 0..<side {
        matrix[y][x] = rgba[(y * side + x) * 4] < 128
    }
}

let canvasW = 850.0, canvasH = 1100.0
let quiet = 4.0
let qrSize = 590.0
let module = qrSize / (Double(side) + quiet * 2)
let qrX = (canvasW - qrSize) / 2
let qrY = 270.0
let qrInset = quiet * module
var moduleRects = ""
for y in 0..<side {
    for x in 0..<side where matrix[y][x] {
        let px = qrX + qrInset + Double(x) * module
        let py = qrY + qrInset + Double(y) * module
        moduleRects += "<rect x=\"\(String(format: "%.3f", px))\" y=\"\(String(format: "%.3f", py))\" width=\"\(String(format: "%.3f", module))\" height=\"\(String(format: "%.3f", module))\" fill=\"#17191e\"/>"
    }
}
let svg = """
<svg xmlns="http://www.w3.org/2000/svg" width="8.5in" height="11in" viewBox="0 0 850 1100" role="img" aria-labelledby="title description">
<title id="title">Loose Change Depot — Scan to walk in</title>
<desc id="description">A QR code that opens the Store 23073 3D walkthrough at \(targetURL)</desc>
<defs>
  <radialGradient id="glow" cx="50%" cy="0%" r="90%"><stop offset="0" stop-color="#303744"/><stop offset="1" stop-color="#14161b"/></radialGradient>
  <filter id="shadow" x="-20%" y="-20%" width="140%" height="150%"><feDropShadow dx="0" dy="12" stdDeviation="14" flood-color="#000" flood-opacity=".32"/></filter>
</defs>
<rect width="850" height="1100" fill="#f0eadb"/>
<rect x="24" y="24" width="802" height="1052" rx="34" fill="url(#glow)"/>
<rect x="39" y="39" width="772" height="1022" rx="26" fill="none" stroke="#ffc629" stroke-opacity=".55" stroke-width="2"/>
<circle cx="425" cy="119" r="37" fill="#ffc629"/>
<circle cx="425" cy="119" r="29" fill="none" stroke="#fff1bd" stroke-width="3"/>
<text x="425" y="132" text-anchor="middle" font-family="Georgia,serif" font-size="43" font-weight="700" fill="#17191e">¢</text>
<text x="425" y="190" text-anchor="middle" font-family="Arial,Helvetica,sans-serif" font-size="33" font-weight="800" letter-spacing="1.2" fill="#ffc629">LOOSE CHANGE DEPOT</text>
<text x="425" y="226" text-anchor="middle" font-family="Arial,Helvetica,sans-serif" font-size="17" font-weight="700" letter-spacing="2.5" fill="#f3f1eb">STORE 23073 · 3D WALKTHROUGH</text>
<text x="425" y="258" text-anchor="middle" font-family="Arial,Helvetica,sans-serif" font-size="14" letter-spacing="1.2" fill="#bbc0ca">TAKE A WALK THROUGH THE STORE</text>
<rect x="119" y="270" width="612" height="612" rx="24" fill="#fffdf7" filter="url(#shadow)"/>
<rect x="119" y="270" width="612" height="612" rx="24" fill="none" stroke="#ffc629" stroke-width="3"/>
\(moduleRects)
<rect x="108" y="909" width="634" height="2" rx="1" fill="#ffc629" opacity=".65"/>
<text x="425" y="959" text-anchor="middle" font-family="Arial,Helvetica,sans-serif" font-size="29" font-weight="900" letter-spacing="2.2" fill="#ffc629">SCAN TO WALK IN</text>
<text x="425" y="996" text-anchor="middle" font-family="Arial,Helvetica,sans-serif" font-size="16" fill="#f3f1eb">Open your phone camera and point it here.</text>
<text x="425" y="1031" text-anchor="middle" font-family="Arial,Helvetica,sans-serif" font-size="15" font-weight="700" fill="#d9dce2">play.loosechangedepot.getlanternline.com</text>
</svg>
"""
let svgURL = outputDir.appendingPathComponent("loose-change-depot-scan-poster.svg")
try svg.write(to: svgURL, atomically: true, encoding: .utf8)

let pngURL = outputDir.appendingPathComponent("loose-change-depot-scan-poster.png")
let pdfURL = outputDir.appendingPathComponent("loose-change-depot-scan-poster.pdf")
func run(_ executable: String, _ args: [String]) throws {
    let process = Process()
    process.executableURL = URL(fileURLWithPath: executable)
    process.arguments = args
    try process.run()
    process.waitUntilExit()
    guard process.terminationStatus == 0 else { throw NSError(domain: "qr-poster", code: Int(process.terminationStatus), userInfo: [NSLocalizedDescriptionKey: "Command failed: \(executable) \(args.joined(separator: " "))"]) }
}
let renderArgs = ["-font", "/System/Library/Fonts/Supplemental/Arial.ttf", "-background", "none", "-density", "300", svgURL.path]
try run("/opt/homebrew/bin/magick", renderArgs + [pngURL.path])
try run("/opt/homebrew/bin/magick", renderArgs + [pdfURL.path])
let pdfProofURL = outputDir.appendingPathComponent(".loose-change-depot-qr-pdf-proof")
try run("/opt/homebrew/bin/pdftoppm", ["-f", "1", "-l", "1", "-r", "150", "-singlefile", "-png", pdfURL.path, pdfProofURL.path])

let request = VNDetectBarcodesRequest()
request.symbologies = [.qr]
try VNImageRequestHandler(url: pngURL).perform([request])
guard let scanned = request.results?.first?.payloadStringValue else { fatalError("The rendered poster QR did not decode") }
guard scanned == targetURL else { fatalError("The poster scanned to an unexpected URL: \(scanned)") }
let pdfRequest = VNDetectBarcodesRequest()
pdfRequest.symbologies = [.qr]
try VNImageRequestHandler(url: URL(fileURLWithPath: pdfProofURL.path + ".png")).perform([pdfRequest])
guard let pdfScanned = pdfRequest.results?.first?.payloadStringValue, pdfScanned == targetURL else { fatalError("The printable PDF QR did not decode correctly") }
try FileManager.default.removeItem(atPath: pdfProofURL.path + ".png")
print("Poster QR verified: \(scanned)")
print("Printable PDF QR verified: \(pdfScanned)")
print("QR modules: \(side) x \(side); correction: H")
print("SVG: \(svgURL.path)")
print("PNG: \(pngURL.path)")
print("PDF: \(pdfURL.path)")
