import { describe, expect, it } from "vitest";
import {
  computeTargetDimensions,
  formatBytes,
  MAX_IMAGE_BYTES,
  MAX_MEGAPIXELS,
  validateImageFile,
} from "./logic.js";

describe("image-compressor logic", () => {
  it("validates MIME type and 25 MB limit", () => {
    expect(validateImageFile({ type: "image/gif", size: 100 }).ok).toBe(false);
    expect(validateImageFile({ type: "image/jpeg", size: MAX_IMAGE_BYTES + 1 }).ok).toBe(false);
    expect(validateImageFile({ type: "image/webp", size: 1024 }).ok).toBe(true);
  });

  it("caps decoded size to 16 megapixels", () => {
    const dims = computeTargetDimensions(6000, 4000, 0);
    expect(dims.downscaledForMp).toBe(true);
    expect(dims.width * dims.height).toBeLessThanOrEqual(MAX_MEGAPIXELS);
  });

  it("formats byte sizes cleanly", () => {
    expect(formatBytes(512)).toBe("512 B");
    expect(formatBytes(2048)).toBe("2.0 KB");
  });
});
