const rawBaseUrl =
  (typeof import.meta !== "undefined" && import.meta.env?.VITE_SITE_URL) ||
  (typeof process !== "undefined" && process.env?.VITE_SITE_URL) ||
  "http://localhost:5173";

export const siteConfig = {
  brandName: "ToolsRoom",
  tagline: "Useful tools that stay on your device.",
  description:
    "A free, privacy-first workbench of browser-based calculators, text utilities, developer tools, and everyday helpers. No accounts, no uploads, no tracking.",
  baseUrl: rawBaseUrl.replace(/\/+$/, ""),
  contactEmail: "",
  repositoryUrl: "https://github.com/bhush/tools",
  ogImage: "/og-default.svg",
};
