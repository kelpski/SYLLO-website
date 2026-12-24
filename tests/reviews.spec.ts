import { expect, test } from "@playwright/test";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { Reviews } from "../src/components/sections/Reviews";
import { averageRating, publishableReviews, reviews } from "../src/content/reviews";
import { en } from "../src/messages/en";
import { fixtureReviews } from "./fixtures/reviews";

test.describe("reviews stay hidden until real", () => {
  test("the shipped review list is empty", () => {
    expect(reviews).toEqual([]);
  });

  test("component renders nothing for an empty list", () => {
    const html = renderToStaticMarkup(createElement(Reviews, { reviews: [], t: en.reviews, locale: "en" }));
    expect(html).toBe("");
  });

  test("component renders the section for a fixture list", () => {
    const list = publishableReviews(fixtureReviews);
    const html = renderToStaticMarkup(createElement(Reviews, { reviews: list, t: en.reviews, locale: "en" }));
    expect(html).toContain('data-testid="reviews-section"');
    expect(html).toContain("Fixture quote one.");
    expect(html).toContain("Testa citāts divi.");
    expect(averageRating(list)).toBe(4.5);
  });

  test("site shows no reviews section, link, page, sitemap entry or rating", async ({ page, request }) => {
    for (const lang of ["en", "lv"]) {
      await page.goto(`/${lang}`);
      await expect(page.getByTestId("reviews-section")).toHaveCount(0);
      await expect(page.getByTestId("site-footer").locator('a[href$="/reviews"]')).toHaveCount(0);
      const jsonLd = await page.locator('script[type="application/ld+json"]').allTextContents();
      expect(jsonLd.join("")).not.toContain("AggregateRating");
      const res = await request.get(`/${lang}/reviews`);
      expect(res.status()).toBe(404);
    }
    const sitemap = await (await request.get("/sitemap.xml")).text();
    expect(sitemap).not.toContain("/reviews");
  });
});
