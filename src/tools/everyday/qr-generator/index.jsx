import { useEffect, useId, useMemo, useRef, useState } from "react";
import { RotateCcw, Sparkles } from "lucide-react";
import { useSmartPayload } from "../../../hooks/useSmartPayload.js";
import {
  CopyButton,
  DownloadButton,
  Field,
  NumberInput,
  SegmentedControl,
  StatusMessage,
  TextArea,
  ToolPanel,
} from "../../../components/tool-ui/index.js";
import { analyzeContrast, buildQrMatrix, buildQrSvg } from "./logic.js";

const ECC_OPTIONS = [
  { value: "L", label: "L (7%)" },
  { value: "M", label: "M (15%)" },
  { value: "Q", label: "Q (25%)" },
  { value: "H", label: "H (30%)" },
];

export default function QrGenerator() {
  const textId = useId();
  const sizeId = useId();
  const fgId = useId();
  const bgId = useId();
  const canvasRef = useRef(null);
  const { consumeSmartPayload } = useSmartPayload();

  const [text, setText] = useState(
    () => consumeSmartPayload("qr-generator")?.value ?? "https://example.com"
  );
  const [ecc, setEcc] = useState("M");
  const [pixelSize, setPixelSize] = useState("256");
  const [fgColor, setFgColor] = useState("#17161D");
  const [bgColor, setBgColor] = useState("#FFFFFF");
  const [pngBlob, setPngBlob] = useState(null);

  const safeSize = Math.min(1024, Math.max(128, Number(pixelSize) || 256));
  const matrix = useMemo(() => buildQrMatrix(text, { ecc, margin: 4 }), [text, ecc]);
  const svgString = useMemo(
    () => (matrix.ok ? buildQrSvg(matrix, { pixelSize: safeSize, fgColor, bgColor }) : ""),
    [matrix, safeSize, fgColor, bgColor]
  );
  const contrast = useMemo(() => analyzeContrast(fgColor, bgColor), [fgColor, bgColor]);

  useEffect(() => {
    if (!matrix.ok || !canvasRef.current) return;
    const canvas = canvasRef.current;
    const { size, data, margin, totalModules } = matrix;
    canvas.width = safeSize;
    canvas.height = safeSize;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    ctx.fillStyle = bgColor;
    ctx.fillRect(0, 0, safeSize, safeSize);

    const cell = safeSize / totalModules;
    ctx.fillStyle = fgColor;
    for (let y = 0; y < size; y++) {
      for (let x = 0; x < size; x++) {
        if (data[y][x]) {
          ctx.fillRect(
            Math.floor((x + margin) * cell),
            Math.floor((y + margin) * cell),
            Math.ceil(cell),
            Math.ceil(cell)
          );
        }
      }
    }
    canvas.toBlob((blob) => {
      if (blob) setPngBlob(blob);
    }, "image/png");
  }, [matrix, safeSize, fgColor, bgColor]);

  const handleReset = () => {
    setText("https://example.com");
    setEcc("M");
    setPixelSize("256");
    setFgColor("#17161D");
    setBgColor("#FFFFFF");
  };

  return (
    <div className="space-y-6">
      <ToolPanel
        title="QR Content & Style"
        actions={
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setText("https://tools-hub.local/tools/qr-generator")}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-[12px] border-[1.5px] border-ink bg-marigold px-3.5 py-2 text-sm font-semibold text-[#14123A]"
            >
              <Sparkles className="h-4 w-4" aria-hidden="true" />
              Try an example
            </button>
            <button
              type="button"
              onClick={handleReset}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-[12px] border-[1.5px] border-line bg-bg px-3.5 py-2 text-sm font-semibold text-ink hover:border-ink"
            >
              <RotateCcw className="h-4 w-4" aria-hidden="true" />
              Reset
            </button>
          </div>
        }
      >
        <div className="space-y-4">
          <Field id={textId} label="Text or URL">
            <TextArea
              id={textId}
              value={text}
              onChange={(e) => setText(e.target.value)}
              rows={3}
              placeholder="Enter URL, Wi-Fi text, or plain text…"
            />
          </Field>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <span className="mb-1.5 block text-sm font-semibold text-ink">Error Correction</span>
              <SegmentedControl
                label="Error correction level"
                options={ECC_OPTIONS}
                value={ecc}
                onChange={setEcc}
              />
            </div>

            <Field id={sizeId} label="PNG / SVG Size (px, 128–1024)">
              <NumberInput
                id={sizeId}
                value={pixelSize}
                onChange={(e) => setPixelSize(e.target.value)}
                min="128"
                max="1024"
                step="32"
              />
            </Field>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <Field id={fgId} label="Foreground Color">
              <div className="flex items-center gap-2">
                <input
                  id={fgId}
                  type="color"
                  value={fgColor}
                  onChange={(e) => setFgColor(e.target.value)}
                  className="h-11 w-14 cursor-pointer rounded-[10px] border-[1.5px] border-line bg-bg p-1"
                />
                <span className="font-mono text-sm text-muted">{fgColor}</span>
              </div>
            </Field>

            <Field id={bgId} label="Background Color">
              <div className="flex items-center gap-2">
                <input
                  id={bgId}
                  type="color"
                  value={bgColor}
                  onChange={(e) => setBgColor(e.target.value)}
                  className="h-11 w-14 cursor-pointer rounded-[10px] border-[1.5px] border-line bg-bg p-1"
                />
                <span className="font-mono text-sm text-muted">{bgColor}</span>
              </div>
            </Field>
          </div>
        </div>
      </ToolPanel>

      <ToolPanel
        title="QR Preview & Download"
        actions={
          <div className="flex flex-wrap gap-2">
            <CopyButton text={svgString} disabled={!matrix.ok} label="Copy SVG" />
            <DownloadButton
              data={svgString}
              filename="qrcode.svg"
              mimeType="image/svg+xml;charset=utf-8"
              label="Download SVG"
              disabled={!matrix.ok}
            />
            <DownloadButton
              data={pngBlob}
              filename="qrcode.png"
              mimeType="image/png"
              label="Download PNG"
              disabled={!matrix.ok || !pngBlob}
            />
          </div>
        }
      >
        {!matrix.ok ? (
          <StatusMessage tone="error">{matrix.error}</StatusMessage>
        ) : (
          <div className="space-y-4">
            {(contrast.lowContrast || contrast.inverted) && (
              <StatusMessage tone="warning">
                {contrast.inverted
                  ? "Light-on-dark QR codes fail on some older camera scanners. Dark modules on a light background are more reliable."
                  : "Low contrast between foreground and background colors may prevent scanners from reading this code."}
              </StatusMessage>
            )}

            <div className="flex flex-col items-center justify-center rounded-[16px] border-[1.5px] border-line bg-bg p-6">
              <canvas
                ref={canvasRef}
                aria-label="Generated QR code preview"
                className="h-auto max-w-[280px] rounded-[12px] border-[1.5px] border-line bg-white"
              />
              <p className="mt-3 text-xs text-muted">
                Quiet zone: {matrix.margin} modules · Matrix: {matrix.size}×{matrix.size}. Scan on two phones before printing.
              </p>
            </div>
          </div>
        )}
      </ToolPanel>
    </div>
  );
}
