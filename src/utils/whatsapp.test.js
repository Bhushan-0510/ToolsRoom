import { describe, expect, it } from "vitest";
import {
  buildWhatsAppUrl,
  normalizeWhatsappNumber,
  WHATSAPP_MESSAGES,
} from "./whatsapp.js";

describe("whatsapp click-to-chat helpers", () => {
  it("preserves the placeholder cleanly when no phone number is configured", () => {
    expect(normalizeWhatsappNumber("[WHATSAPP_NUMBER]")).toBe("[WHATSAPP_NUMBER]");
    expect(normalizeWhatsappNumber("")).toBe("[WHATSAPP_NUMBER]");
  });

  it("strips +, spaces, and hyphens to produce digits only for real numbers", () => {
    expect(normalizeWhatsappNumber("+91 98765-43210")).toBe("919876543210");
    expect(normalizeWhatsappNumber("1 (415) 555-0199")).toBe("14155550199");
  });

  it("builds a properly URL-encoded wa.me link for Suggest a Tool and Share Feedback", () => {
    const toolUrl = buildWhatsAppUrl(WHATSAPP_MESSAGES.suggestTool, "+91 98765-43210");
    expect(toolUrl.startsWith("https://wa.me/919876543210?text=")).toBe(true);
    const parsedTool = new URL(toolUrl);
    expect(parsedTool.searchParams.get("text")).toBe(WHATSAPP_MESSAGES.suggestTool);

    const feedbackUrl = buildWhatsAppUrl(WHATSAPP_MESSAGES.shareFeedback, "[WHATSAPP_NUMBER]");
    expect(feedbackUrl.startsWith("https://wa.me/[WHATSAPP_NUMBER]?text=")).toBe(true);
    expect(decodeURIComponent(feedbackUrl.split("?text=")[1])).toBe(
      WHATSAPP_MESSAGES.shareFeedback
    );
  });
});
