import { expect, test } from "@playwright/test";

test.describe("home page", () => {
  test("renders the hero headline in English", async ({ page }) => {
    await page.goto("/en");
    await expect(page.getByRole("heading", { level: 1 })).toContainText("School, organised");
    await expect(page.locator("html")).toHaveAttribute("lang", "en");
  });

  test("renders the hero headline in Latvian", async ({ page }) => {
    await page.goto("/lv");
    await expect(page.getByRole("heading", { level: 1 })).toContainText("Skola, sakārtota");
    await expect(page.locator("html")).toHaveAttribute("lang", "lv");
  });

  test("redirects / by Accept-Language", async ({ browser }) => {
    const context = await browser.newContext({ locale: "lv-LV", extraHTTPHeaders: { "accept-language": "lv-LV,lv;q=0.9" } });
    const page = await context.newPage();
    await page.goto("/");
    await expect(page).toHaveURL(/\/lv$/);
    await context.close();
  });

  test("pricing toggle changes the price and shows the computed saving", async ({ page }) => {
    await page.goto("/en#pricing");
    const saving = Math.floor(((4.99 * 12 - 39.99) / (4.99 * 12)) * 100);
    await expect(page.getByTestId("saving-badge")).toHaveText(`Save ${saving}%`);
    await expect(page.getByTestId("pro-price")).toHaveText("€39.99");
    await page.getByTestId("billing-monthly").click();
    await expect(page.getByTestId("pro-price")).toHaveText("€4.99");
    await page.getByTestId("billing-annual").click();
    await expect(page.getByTestId("pro-price")).toHaveText("€39.99");
    await expect(page.getByTestId("pro-note")).toContainText("€3.33");
  });

  test("FAQ items expand and collapse", async ({ page }) => {
    await page.goto("/en#faq");
    const question = page.getByRole("button", { name: "Does Syllo connect to E-klase?" });
    await expect(question).toHaveAttribute("aria-expanded", "false");
    await question.click();
    await expect(question).toHaveAttribute("aria-expanded", "true");
    await expect(page.getByRole("region", { name: "Does Syllo connect to E-klase?" })).toContainText("Not yet");
    await question.click();
    await expect(question).toHaveAttribute("aria-expanded", "false");
  });

  test("planner demo re-plans when training is added", async ({ page }) => {
    await page.goto("/en#features");
    const wednesdayBlocks = () =>
      page.locator('[data-testid="planner-block"][data-day="2"]').evaluateAll((els) =>
        els.map((el) => ({ start: Number(el.getAttribute("data-start")), end: Number(el.getAttribute("data-end")) })),
      );
    const before = await wednesdayBlocks();
    // In the base week, a session sits in Wednesday's 18:00–19:30 window.
    expect(before.some((b) => b.end > 17 * 60 + 45 && b.start < 19 * 60 + 45)).toBe(true);

    await page.getByTestId("planner-toggle-training").click();
    await expect(page.getByTestId("planner-event-training-wed")).toBeVisible();
    await expect(page.getByTestId("planner-summary")).toContainText("Re-planned");

    const after = await wednesdayBlocks();
    // No Wednesday session may overlap training (18:00–19:30) or its 15-minute buffer.
    for (const b of after) {
      expect(b.start >= 19 * 60 + 45 || b.end <= 17 * 60 + 45).toBe(true);
    }
    expect(after).not.toEqual(before);
  });

  test("every footer link returns 200", async ({ page, request }) => {
    await page.goto("/en");
    const hrefs = await page
      .getByTestId("site-footer")
      .locator("a[href^='/']")
      .evaluateAll((links) => [...new Set(links.map((a) => (a as HTMLAnchorElement).getAttribute("href")!))]);
    expect(hrefs.length).toBeGreaterThanOrEqual(12);
    for (const href of hrefs) {
      const response = await request.get(href.split("#")[0]!);
      expect(response.status(), href).toBe(200);
    }
  });
});
