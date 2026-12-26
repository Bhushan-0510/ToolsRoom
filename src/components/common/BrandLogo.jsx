import { siteConfig } from "../../site.config";

/**
 * Renders the ToolsRoom brand lockup using the official transparent logo assets.
 * Uses CSS dark-mode classes to avoid hydration mismatches on theme-aware surfaces.
 */
export function BrandLogo({ variant = "auto", className = "h-7 w-auto" }) {
  if (variant === "light") {
    return (
      <img
        src="/logo-toolsroom-light.png"
        alt={siteConfig.brandName}
        width={1482}
        height={400}
        className={`block object-contain ${className}`}
      />
    );
  }

  if (variant === "dark") {
    return (
      <img
        src="/logo-toolsroom.png"
        alt={siteConfig.brandName}
        width={1482}
        height={400}
        className={`block object-contain ${className}`}
      />
    );
  }

  return (
    <>
      <img
        src="/logo-toolsroom.png"
        alt={siteConfig.brandName}
        width={1482}
        height={400}
        className={`block object-contain dark:hidden ${className}`}
      />
      <img
        src="/logo-toolsroom-light.png"
        alt={siteConfig.brandName}
        width={1482}
        height={400}
        className={`hidden object-contain dark:block ${className}`}
      />
    </>
  );
}
