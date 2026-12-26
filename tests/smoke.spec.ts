import { expect, test } from "@playwright/test";

test.describe("home page", () => {
  test("renders the hero headline in English", async ({ page }) => {
    await page.goto("/en");
    await expect(page.getByRole("heading", { level: 1 })).toContainText("School and your plans, in one place");
    await expect(page.locator("html")).toHaveAttribute("lang", "en");
  });

  test("renders the hero headline in Latvian", async ({ page }) => {
    await page.goto("/lv");
    await expect(page.getByRole("heading", { level: 1 })).toContainText("Skola un tavi plāni vienuviet");
    await expect(page.locator("html")).toHaveAttribute("lang", "lv");
  });

  test("sends / to the visitor's language", async ({ browser }) => {
    const context = await browser.newContext({ locale: "lv-LV", extraHTTPHeaders: { "accept-language": "lv-LV,lv;q=0.9" } });
    const page = await context.newPage();
    await page.goto("/");
    await expect(page).toHaveURL(/\/lv\/?$/);
    await context.close();
  });

  test("pricing toggle changes the price and shows the computed saving", async ({ page }) => {
    await page.goto("/en#pricing");
    const saving = Math.floor(((4.99 * 12 - 39.99) / (4.99 * 12)) * 100);
    await expect(page.getByTestId("saving-badge")).toHaveText(`Save ${saving}%`);
    await expect(page.getByTestId("premium-price")).toHaveText("€39.99");
    await page.getByTestId("billing-monthly").click();
    await expect(page.getByTestId("premium-price")).toHaveText("€4.99");
    await page.getByTestId("billing-annual").click();
    await expect(page.getByTestId("premium-price")).toHaveText("€39.99");
    await expect(page.getByTestId("premium-note")).toContainText("€3.33");
  });

  test("FAQ items expand and collapse", async ({ page }) => {
    await page.goto("/en#faq");
    const question = page.getByRole("button", { name: "Is it free? What does Premium add?" });
    await expect(question).toHaveAttribute("aria-expanded", "false");
    await question.click();
    await expect(question).toHaveAttribute("aria-expanded", "true");
    await expect(page.getByRole("region", { name: "Is it free? What does Premium add?" })).toContainText("10 assistant messages a day");
    await question.click();
    await expect(question).toHaveAttribute("aria-expanded", "false");
  });

  test("hero describes what works today and never claims an E-klase sync", async ({ page }) => {
    await page.goto("/en");
    await expect(page.locator("#top")).toContainText("Add homework by scanning a screenshot, pasting text or typing it in.");
    await expect(page.locator("main")).not.toContainText("E-klase");
    await page.goto("/lv");
    await expect(page.locator("#top")).toContainText("noskenējot ekrānuzņēmumu");
    await expect(page.locator("main")).not.toContainText("E-klas");
  });

  test("widget showcase switches size and appearance", async ({ page }) => {
    await page.goto("/en#widgets");
    // The outgoing widget animates out, so match the incoming one by its attributes.
    await expect(page.locator('[data-testid="widget-preview"][data-size="medium"]')).toBeVisible();
    await page.getByRole("radio", { name: "Large" }).click();
    await expect(page.locator('[data-testid="widget-preview"][data-size="large"]')).toBeVisible();
    await page.getByRole("radio", { name: "Due tomorrow" }).click();
    await expect(
      page.locator('[data-testid="widget-preview"][data-size="large"]', { hasText: "Maths test" }),
    ).toBeVisible();
    await expect(page.locator("#widgets")).toContainText("Premium");
  });

  test("pricing never promises unlimited usage", async ({ page }) => {
    for (const lang of ["en", "lv"]) {
      await page.goto(`/${lang}`);
      const text = (await page.locator("#pricing").innerText()).toLowerCase();
      expect(text).not.toContain("unlimited");
      expect(text).not.toContain("neierobežot");
    }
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
