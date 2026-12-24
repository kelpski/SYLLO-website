// TEST-ONLY fixture. Never import this from src/ and never copy it into src/content/reviews.ts.
import type { Review } from "../../src/content/reviews";

export const fixtureReviews: Review[] = [
  { name: "Test A.", role: "Test fixture", quote: "Fixture quote one.", rating: 5, date: "2027-01-01", locale: "en", consent: true },
  { name: "Tests B.", role: "Testa dati", quote: "Testa citāts divi.", rating: 4, date: "2027-01-02", locale: "lv", consent: true },
];
