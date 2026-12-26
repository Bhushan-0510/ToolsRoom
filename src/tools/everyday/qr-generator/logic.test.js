import { describe, expect, it } from "vitest";
import jsQR from "jsqr";
import { analyzeContrast, buildQrMatrix, buildQrSvg, renderQrToImageData } from "./logic.js";

describe("QR Generator logic", () => {
  it("encodes and decodes back to the exact input using dev-only decoder", () => {
    const input = "https://tools-hub.local/tools/qr-generator?ok=1";
    const matrix = buildQrMatrix(input, { ecc: "M", margin: 4 });
    expect(matrix.ok).toBe(true);
    expect(matrix.margin).toBeGreaterThanOrEqual(4);

    const svg = buildQrSvg(matrix, { pixelSize: 256 });
    expect(svg).toContain("<svg");
    expect(svg).not.toContain(input);

    const img = renderQrToImageData(matrix, { pixelSize: 256 });
    const decoded = jsQR(img.data, img.width, img.height);
    expect(decoded?.data).toBe(input);
  });

  it("warns on low contrast and light-on-dark", () => {
    const low = analyzeContrast("#888888", "#999999");
    expect(low.lowContrast).toBe(true);
    const inv = analyzeContrast("#FFFFFF", "#17161D");
    expect(inv.inverted).toBe(true);
  });

  it("returns friendly error when data exceeds capacity", () => {
    const res = buildQrMatrix("A".repeat(4000), { ecc: "H" });
    expect(res.ok).toBe(false);
    expect(res.error).toMatch(/capacity/i);
  });
});
