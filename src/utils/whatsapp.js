import { siteConfig } from "../site.config.js";

export const WHATSAPP_MESSAGES = {
  suggestTool: `Hi! I have a suggestion for ToolsRoom. I would like to request a tool that is not currently available.

Tool name:
What I want it to do:
Why it would be useful:

Thank you!`,
  shareFeedback: `Hi! I would like to share some feedback about ToolsRoom.

My feedback:

Thank you!`,
};

/**
 * Normalizes a configured phone string to digits only (stripping `+`, spaces, hyphens)
 * while preserving an explicit `[WHATSAPP_NUMBER]` placeholder until configured.
 */
export function normalizeWhatsappNumber(rawNumber) {
  const value = String(rawNumber ?? "").trim();
  if (!value || value.includes("[WHATSAPP_NUMBER]")) {
    return "[WHATSAPP_NUMBER]";
  }
  const digits = value.replace(/\D/g, "");
  return digits || "[WHATSAPP_NUMBER]";
}

/**
 * Builds an official `https://wa.me/<number>?text=<encoded>` click-to-chat URL
 * using the central `siteConfig.whatsappNumber` destination.
 */
export function buildWhatsAppUrl(message, numberOverride = siteConfig.whatsappNumber) {
  const number = normalizeWhatsappNumber(numberOverride);
  const encoded = encodeURIComponent(String(message ?? ""));
  return `https://wa.me/${number}?text=${encoded}`;
}
