import type { Metadata } from "next";
import { brand } from "@/brand";
import { notFound } from "next/navigation";
import { Hero } from "@/components/sections/Hero";
import { HowItWorks } from "@/components/sections/HowItWorks";
import { Pricing } from "@/components/sections/Pricing";
import { Faq } from "@/components/sections/Faq";
import { FinalCta } from "@/components/sections/FinalCta";
import { SectionHeader } from "@/components/SectionHeader";
import { WidgetsDemo } from "@/components/demos/WidgetsDemo";
import { getMessages, hasLocale, localePath } from "@/lib/i18n";
import { links, siteUrl } from "@/lib/env";
import { pageMetadata } from "@/lib/seo";
import { PREMIUM_ANNUAL_EUR, PREMIUM_MONTHLY_EUR } from "@/lib/pricing";
import { JsonLd } from "@/components/JsonLd";
import { Reviews } from "@/components/sections/Reviews";
import { averageRating, publishableReviews } from "@/content/reviews";

export async function generateMetadata({ params }: PageProps<"/[lang]">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const m = getMessages(lang);
  return pageMetadata(lang, "/", null, m.meta.description);
}

export default async function HomePage({ params }: PageProps<"/[lang]">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const m = getMessages(lang);

  const reviewList = publishableReviews();
  const softwareJsonLd = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: brand.name,
    applicationCategory: "EducationalApplication",
    operatingSystem: "Web, iOS, Android",
    description: m.meta.description,
    url: `${siteUrl}/${lang}`,
    inLanguage: ["en", "lv"],
    // Only real, consented reviews ever produce a rating.
    ...(reviewList.length
      ? {
          aggregateRating: {
            "@type": "AggregateRating",
            ratingValue: averageRating(reviewList),
            reviewCount: reviewList.length,
            bestRating: 5,
            worstRating: 1,
          },
        }
      : {}),
    offers: [
      { "@type": "Offer", name: m.pricing.free.name, price: "0", priceCurrency: "EUR" },
      {
        "@type": "Offer",
        name: `${m.pricing.premium.name} (${m.pricing.monthly})`,
        price: PREMIUM_MONTHLY_EUR.toFixed(2),
        priceCurrency: "EUR",
      },
      {
        "@type": "Offer",
        name: `${m.pricing.premium.name} (${m.pricing.annual})`,
        price: PREMIUM_ANNUAL_EUR.toFixed(2),
        priceCurrency: "EUR",
      },
    ],
  };
  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: m.faq.items.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: { "@type": "Answer", text: item.a },
    })),
  };

  return (
    <>
      <JsonLd data={softwareJsonLd} />
      <JsonLd data={faqJsonLd} />

      <Hero t={m.hero} phone={m.phone} signUpHref={links.signUp} />
      <HowItWorks t={m.how} subjects={m.subjects} demoLabel={m.common.interactiveDemo} widget={m.hero.widget} />

      <section id="widgets" data-nav="widgets" aria-labelledby="widgets-title" className="py-24 sm:py-32">
        <div className="container-page">
          <WidgetsDemo
            t={m.widgets}
            phoneTime={m.phone.time}
            intro={
              <SectionHeader id="widgets-title" title={m.widgets.title} body={m.widgets.body}>
                <p className="mt-5 inline-flex items-center gap-2 rounded-full border border-lavender/30 bg-lavender/10 px-3 py-1 text-[0.8125rem] font-[540] text-lavender">
                  {m.common.premium}
                  <span className="font-normal text-ink-2">{m.widgets.premiumNote}</span>
                </p>
              </SectionHeader>
            }
          />
        </div>
      </section>

      <Reviews reviews={reviewList} t={m.reviews} locale={lang} />
      <Pricing t={m.pricing} locale={lang} signUpHref={links.signUp} termsHref={localePath(lang, "/subscription-terms")} />
      <Faq t={m.faq} />
      <FinalCta t={m.cta} />
    </>
  );
}
