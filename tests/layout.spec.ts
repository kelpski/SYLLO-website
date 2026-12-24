import { expect, test } from "@playwright/test";
import { en } from "../src/messages/en";

const PAGES = [
  "",
  "/about",
  "/contact",
  "/help",
  ...en.pages.help.articles.map((a) => `/help/${a.slug}`),
  "/privacy",
  "/terms",
  "/cookies",
  "/subscription-terms",
  "/account-deletion",
  "/brand",
  "/this-page-does-not-exist",
];
const WIDTHS = [320, 360, 390, 414, 768, 1024, 1440, 1920];

test.describe("no horizontal scrolling", () => {
  for (const lang of ["en", "lv"]) {
    for (const path of PAGES) {
      test(`/${lang}${path} fits every width`, async ({ page }) => {
        for (const width of WIDTHS) {
          await page.setViewportSize({ width, height: 900 });
          await page.goto(`/${lang}${path}`);
          // Disable the overflow-x safety net so the test catches real causes of overflow.
          await page.addStyleTag({ content: "html,body{overflow-x:visible!important}" });
          // Scroll through so scroll-linked/sticky sections are measured in every state.
          for (const y of [0, 0.25, 0.5, 0.75, 1]) {
            await page.evaluate((f) => window.scrollTo(0, (document.body.scrollHeight - innerHeight) * f), y);
            const { scrollWidth, innerWidth } = await page.evaluate(() => ({
              scrollWidth: document.documentElement.scrollWidth,
              innerWidth: window.innerWidth,
            }));
            expect(scrollWidth, `${width}px at ${y * 100}%`).toBeLessThanOrEqual(innerWidth);
          }
        }
      });
    }
  }

  test("a sideways touch swipe does not scroll the page horizontally", async ({ browser }) => {
    const context = await browser.newContext({ viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true });
    const page = await context.newPage();
    await page.goto("/lv");
    for (const y of [400, 1600, 3200]) {
      await page.evaluate((v) => window.scrollTo(0, v), y);
      const cdp = await context.newCDPSession(page);
      await cdp.send("Input.synthesizeScrollGesture", { x: 300, y: 400, xDistance: -300, yDistance: 0, gestureSourceType: "touch" });
      expect(await page.evaluate(() => window.scrollX)).toBe(0);
      expect(await page.evaluate(() => document.documentElement.scrollLeft)).toBe(0);
    }
    await context.close();
  });
});
