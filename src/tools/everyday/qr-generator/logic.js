import { encode } from "uqr";

function hexToRgb(hex) {
  const clean = (hex || "").replace(/^#/, "");
  if (!/^[0-9a-fA-F]{6}$/.test(clean)) return null;
  return {
    r: parseInt(clean.slice(0, 2), 16),
    g: parseInt(clean.slice(2, 4), 16),
    b: parseInt(clean.slice(4, 6), 16),
  };
}

function relativeLuminance({ r, g, b }) {
  const [rs, gs, bs] = [r, g, b].map((c) => {
    const s = c / 255;
    return s <= 0.03928 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * rs + 0.7152 * gs + 0.0722 * bs;
}

export function analyzeContrast(fgHex, bgHex) {
  const fg = hexToRgb(fgHex);
  const bg = hexToRgb(bgHex);
  if (!fg || !bg) return { lowContrast: false, inverted: false, ratio: 21 };

  const lFg = relativeLuminance(fg);
  const lBg = relativeLuminance(bg);
  const lighter = Math.max(lFg, lBg);
  const darker = Math.min(lFg, lBg);
  const ratio = (lighter + 0.05) / (darker + 0.05);

  return {
    ratio,
    lowContrast: ratio < 3.0,
    inverted: lFg > lBg,
  };
}

export function buildQrMatrix(text, { ecc = "M", margin = 4 } = {}) {
  if (typeof text !== "string" || !text.trim()) {
    return { ok: false, error: "Enter text or a URL to generate a QR code." };
  }
  const safeMargin = Math.max(4, Number(margin) || 4);
  try {
    const qr = encode(text, { ecc });
    return {
      ok: true,
      size: qr.size,
      data: qr.data,
      margin: safeMargin,
      totalModules: qr.size + safeMargin * 2,
    };
  } catch {
    return {
      ok: false,
      error:
        "Input exceeds QR code capacity for this error correction level. Shorten the text or lower error correction to L.",
    };
  }
}

export function buildQrSvg(matrix, { pixelSize = 256, fgColor = "#17161D", bgColor = "#FFFFFF" } = {}) {
  const { size, data, margin, totalModules } = matrix;
  const rects = [];
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      if (data[y][x]) {
        rects.push(`<rect x="${x + margin}" y="${y + margin}" width="1" height="1"/>`);
      }
    }
  }
  return [
    `<svg xmlns="http://www.w3.org/2000/svg" width="${pixelSize}" height="${pixelSize}" viewBox="0 0 ${totalModules} ${totalModules}" shape-rendering="crispEdges" role="img" aria-label="QR code">`,
    `<rect width="100%" height="100%" fill="${bgColor}"/>`,
    `<g fill="${fgColor}">${rects.join("")}</g>`,
    `</svg>`,
  ].join("");
}

export function renderQrToImageData(matrix, { pixelSize = 256, fgRgb = [23, 22, 29, 255], bgRgb = [255, 255, 255, 255] } = {}) {
  const { size, data, margin, totalModules } = matrix;
  const scale = Math.max(1, Math.floor(pixelSize / totalModules));
  const width = totalModules * scale;
  const pixels = new Uint8ClampedArray(width * width * 4);

  for (let py = 0; py < width; py++) {
    const my = Math.floor(py / scale) - margin;
    for (let px = 0; px < width; px++) {
      const mx = Math.floor(px / scale) - margin;
      const isDark = mx >= 0 && mx < size && my >= 0 && my < size && data[my][mx];
      const color = isDark ? fgRgb : bgRgb;
      const idx = (py * width + px) * 4;
      pixels[idx] = color[0];
      pixels[idx + 1] = color[1];
      pixels[idx + 2] = color[2];
      pixels[idx + 3] = color[3];
    }
  }
  return { width, height: width, data: pixels };
}
