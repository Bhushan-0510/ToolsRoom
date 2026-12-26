import { computeTargetDimensions } from "./logic.js";

self.onmessage = async (event) => {
  const { id, file, outputType, quality, maxWidth } = event.data;
  try {
    const bitmap = await createImageBitmap(file, { imageOrientation: "from-image" });
    const origW = bitmap.width;
    const origH = bitmap.height;
    const { width, height, downscaledForMp } = computeTargetDimensions(origW, origH, maxWidth);

    const canvas = new OffscreenCanvas(width, height);
    const ctx = canvas.getContext("2d");
    if (!ctx) throw new Error("Canvas 2D context unavailable.");

    if (outputType === "image/jpeg") {
      ctx.fillStyle = "#FFFFFF";
      ctx.fillRect(0, 0, width, height);
    }
    ctx.drawImage(bitmap, 0, 0, width, height);
    bitmap.close();

    const blob = await canvas.convertToBlob({
      type: outputType,
      quality: outputType === "image/png" ? undefined : quality,
    });

    const webpUnsupported = outputType === "image/webp" && blob.type !== "image/webp";

    self.postMessage({
      id,
      ok: true,
      blob,
      origW,
      origH,
      width,
      height,
      downscaledForMp,
      webpUnsupported,
    });
  } catch (err) {
    self.postMessage({
      id,
      ok: false,
      error: err instanceof Error ? err.message : "Failed to decode or compress image.",
    });
  }
};
