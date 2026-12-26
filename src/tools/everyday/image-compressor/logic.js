export const ALLOWED_IMAGE_TYPES = new Set([
  "image/jpeg",
  "image/png",
  "image/webp",
]);

export const MAX_IMAGE_BYTES = 25 * 1024 * 1024;
export const MAX_MEGAPIXELS = 16_000_000;

export function validateImageFile(file) {
  if (!file) return { ok: false, error: "Choose an image file first." };
  if (!ALLOWED_IMAGE_TYPES.has(file.type)) {
    return {
      ok: false,
      error: "Unsupported file type. Choose a JPEG, PNG, or WebP image.",
    };
  }
  if (file.size > MAX_IMAGE_BYTES) {
    return {
      ok: false,
      error: "Image exceeds the 25 MB size limit.",
    };
  }
  return { ok: true };
}

export function computeTargetDimensions(width, height, maxWidth = 0) {
  let targetW = width;
  let targetH = height;
  let downscaledForMp = false;

  if (maxWidth > 0 && targetW > maxWidth) {
    const ratio = maxWidth / targetW;
    targetW = Math.round(maxWidth);
    targetH = Math.max(1, Math.round(targetH * ratio));
  }

  if (targetW * targetH > MAX_MEGAPIXELS) {
    const scale = Math.sqrt(MAX_MEGAPIXELS / (targetW * targetH));
    targetW = Math.max(1, Math.floor(targetW * scale));
    targetH = Math.max(1, Math.floor(targetH * scale));
    downscaledForMp = true;
  }

  return { width: targetW, height: targetH, downscaledForMp };
}

export function formatBytes(bytes) {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}
