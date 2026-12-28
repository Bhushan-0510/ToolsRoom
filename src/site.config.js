const rawBaseUrl =
  (typeof import.meta !== "undefined" && import.meta.env?.VITE_SITE_URL) ||
  (typeof process !== "undefined" && process.env?.VITE_SITE_URL) ||
  "http://localhost:5173";

const rawCreatorName =
  (typeof import.meta !== "undefined" && import.meta.env?.VITE_CREATOR_NAME) ||
  (typeof process !== "undefined" && process.env?.VITE_CREATOR_NAME) ||
  "";

const rawWhatsappNumber =
  (typeof import.meta !== "undefined" && import.meta.env?.VITE_WHATSAPP_NUMBER) ||
  (typeof process !== "undefined" && process.env?.VITE_WHATSAPP_NUMBER) ||
  "";

export const siteConfig = {
  brandName: "ToolsRoom",
  tagline: "Useful tools that stay on your device.",
  description:
    "A free, privacy-first workbench of browser-based calculators, text utilities, developer tools, and everyday helpers. No accounts, no uploads, no tracking.",
  baseUrl: rawBaseUrl.replace(/\/+$/, ""),
  /**
   * Central creator attribution & WhatsApp suggestion settings.
   * Override anytime via `VITE_CREATOR_NAME` / `VITE_WHATSAPP_NUMBER` or edit below.
   * `whatsappNumber` contains country code + digits only (no `+`, spaces, or hyphens).
   */
  creatorName: rawCreatorName.trim() || "Bhushan Galgunde",
  creatorUrl: "https://bhushan-portfolio-webdev.vercel.app/",
  whatsappNumber: rawWhatsappNumber.trim() || "918956422281",
  contactEmail: "",
  repositoryUrl: "https://github.com/bhush/tools",
  ogImage: "/og-default.svg",
};
