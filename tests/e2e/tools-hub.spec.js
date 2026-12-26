import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

const TOOL_ROUTES = [
  "/tools/gst-calculator",
  "/tools/percentage-calculator",
  "/tools/age-calculator",
  "/tools/word-counter",
  "/tools/case-converter",
  "/tools/json-formatter",
  "/tools/uuid-generator",
  "/tools/qr-generator",
  "/tools/image-compressor",
  "/tools/pomodoro-timer",
];

test.describe("ToolsRoom E2E", () => {
  test("homepage loads with zero console errors, no tool chunks, no overflow, and passes axe", async ({ page }) => {
    const errors = [];
    const requestedUrls = [];
    page.on("pageerror", (err) => errors.push(err.message));
    page.on("console", (msg) => {
      if (msg.type() === "error") errors.push(msg.text());
    });
    page.on("request", (req) => requestedUrls.push(req.url()));

    await page.goto("/");
    await expect(page).toHaveTitle(/ToolsRoom/);
    await expect(page.getByRole("heading", { level: 1 })).toContainText(
      "Small tools."
    );
    const headerLogo = page.locator('header img[alt="ToolsRoom"]:visible').first();
    await expect(headerLogo).toBeVisible();
    const logoLoaded = await headerLogo.evaluate((img) => img.complete && img.naturalWidth > 0);
    expect(logoLoaded).toBe(true);

    for (const asset of ["/favicon.svg", "/favicon.ico", "/site.webmanifest"]) {
      const res = await page.request.get(asset);
      expect(res.status()).toBe(200);
    }

    const hasOverflow = await page.evaluate(
      () => document.documentElement.scrollWidth > window.innerWidth
    );
    expect(hasOverflow).toBe(false);

    const toolChunkRequests = requestedUrls.filter((url) =>
      /gst-calculator|percentage-calculator|age-calculator|word-counter|case-converter|json-formatter|uuid-generator|qr-generator|image-compressor|pomodoro-timer/i.test(
        url
      )
    );
    expect(toolChunkRequests).toEqual([]);
    expect(errors).toEqual([]);

    const axeResults = await new AxeBuilder({ page }).analyze();
    expect(axeResults.violations).toEqual([]);
  });

  test("entire tool card is clickable, title never underlines, and favorite does not navigate", async ({ page }) => {
    await page.goto("/tools");

    const card = page.locator("article.th-card").first();
    const titleLink = card.locator("h3 a.th-card-link");
    const expectedHref = await titleLink.getAttribute("href");

    // 1. Hover over title link and verify no underline
    await titleLink.hover();
    const textDecoration = await titleLink.evaluate(
      (el) => getComputedStyle(el).textDecorationLine
    );
    expect(textDecoration).toBe("none");

    // 2. Favorite button does not navigate
    const favBtn = card.locator("button[aria-pressed]");
    await favBtn.click();
    await expect(page).toHaveURL(/\/tools$/);
    await expect(favBtn).toHaveAttribute("aria-pressed", "true");

    // 3. Clicking description inside card navigates to tool (real browser hit-test)
    const descBox = await card.locator("p").first().boundingBox();
    await page.mouse.click(descBox.x + descBox.width / 2, descBox.y + descBox.height / 2);
    await expect(page).toHaveURL(new RegExp(`${expectedHref}$`));

    // 4. Clicking icon inside card navigates to tool
    await page.goto("/tools");
    const iconBox = await card.locator("span").first().boundingBox();
    await page.mouse.click(iconBox.x + iconBox.width / 2, iconBox.y + iconBox.height / 2);
    await expect(page).toHaveURL(new RegExp(`${expectedHref}$`));

    // 5. Clicking card padding/edge navigates to tool
    await page.goto("/tools");
    await card.scrollIntoViewIfNeeded();
    const box = await card.boundingBox();
    await page.mouse.click(box.x + 8, box.y + 8);
    await expect(page).toHaveURL(new RegExp(`${expectedHref}$`));

    // 5. Keyboard focus + Enter opens tool
    await page.goto("/tools");
    await titleLink.focus();
    await page.keyboard.press("Enter");
    await expect(page).toHaveURL(new RegExp(`${expectedHref}$`));
  });

  test("keyboard-only Ctrl+K command palette opens, searches, and navigates", async ({ page }) => {
    await page.goto("/");
    await page.keyboard.press("Control+k");
    const dialog = page.getByRole("dialog", { name: /Search tools/i });
    await expect(dialog).toBeVisible();

    await page.keyboard.type("gst");
    await page.keyboard.press("Enter");
    await expect(page).toHaveURL(/\/tools\/gst-calculator/);
  });

  test("favorites, recent tools, back button, and dark theme persist across reload", async ({ page }) => {
    await page.goto("/tools/gst-calculator");
    await expect(page.getByRole("button", { name: /Back to/i })).toBeVisible();
    const favBtn = page.getByRole("button", { name: /Save GST Calculator to favorites/i });
    await favBtn.click();
    await expect(
      page.getByRole("button", { name: /Remove GST Calculator from favorites/i })
    ).toBeVisible();

    const themeBtn = page.getByRole("button", { name: /Switch to dark mode/i });
    await themeBtn.click();
    await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");

    await page.reload();
    await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
    await expect(
      page.getByRole("button", { name: /Remove GST Calculator from favorites/i })
    ).toBeVisible();

    await page.goto("/");
    await expect(page.getByRole("heading", { name: /Recently used/i })).toBeVisible();
  });

  test("direct deep link returns 200 and unknown URL returns 404", async ({ request }) => {
    const okRes = await request.get("/tools/json-formatter");
    expect(okRes.status()).toBe(200);

    const notFoundRes = await request.get("/this-route-does-not-exist");
    expect(notFoundRes.status()).toBe(404);
  });

  test("all 10 tools load, work, and pass axe scan", async ({ page }) => {
    test.setTimeout(60_000);
    for (const route of TOOL_ROUTES) {
      const errors = [];
      page.on("pageerror", (err) => errors.push(err.message));
      await page.goto(route);
      await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
      expect(errors).toEqual([]);

      const axeResults = await new AxeBuilder({ page }).analyze();
      expect(axeResults.violations, `Axe violations on ${route}`).toEqual([]);
    }
  });
});
