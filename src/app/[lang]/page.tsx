import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Hero } from "@/components/sections/Hero";
import { Problem } from "@/components/sections/Problem";
import { HowItWorks } from "@/components/sections/HowItWorks";
import { Integrations } from "@/components/sections/Integrations";
import { Privacy } from "@/components/sections/Privacy";
import { Pricing } from "@/components/sections/Pricing";
import { Faq } from "@/components/sections/Faq";
import { FinalCta } from "@/components/sections/FinalCta";
import { SectionHeader } from "@/components/SectionHeader";
import { DemoBadge } from "@/components/DemoBadge";
import { AssistantDemo, DevicesDemo, PlannerDemo, StudyToolsDemo, WidgetsDemo } from "@/components/demos/lazy";
import { getMessages, hasLocale, localePath } from "@/lib/i18n";
import { links, siteUrl } from "@/lib/env";
import { pageMetadata } from "@/lib/seo";
import { PRO_ANNUAL_EUR, PRO_MONTHLY_EUR } from "@/lib/pricing";
import { JsonLd } from "@/components/JsonLd";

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

  const softwareJsonLd = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: "Syllo",
    applicationCategory: "EducationalApplication",
    operatingSystem: "Web, iOS, Android",
    description: m.meta.description,
    url: `${siteUrl}/${lang}`,
    inLanguage: ["en", "lv"],
    offers: [
      { "@type": "Offer", name: m.pricing.free.name, price: "0", priceCurrency: "EUR" },
      {
        "@type": "Offer",
        name: `${m.pricing.pro.name} (${m.pricing.monthly})`,
        price: PRO_MONTHLY_EUR.toFixed(2),
        priceCurrency: "EUR",
      },
      {
        "@type": "Offer",
        name: `${m.pricing.pro.name} (${m.pricing.annual})`,
        price: PRO_ANNUAL_EUR.toFixed(2),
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
      <Problem t={m.problem} />
      <HowItWorks t={m.how} subjects={m.subjects} demoLabel={m.common.interactiveDemo} />

      <section id="features" data-nav="features" aria-labelledby="planner-title" className="py-24 sm:py-32">
        <div className="container-page">
          <SectionHeader id="planner-title" title={m.planner.title} body={m.planner.body} split />
          <div className="mt-6 mb-10">
            <DemoBadge label={m.common.interactiveDemo} />
          </div>
          <PlannerDemo t={m.planner} subjects={m.subjects} />
        </div>
      </section>

      <section id="ai" data-nav="ai" aria-labelledby="ai-title" className="relative py-24 sm:py-32">
        <div className="container-page">
          <SectionHeader id="ai-title" title={m.assistant.title} body={m.assistant.body} />
          <div className="mt-12">
            <AssistantDemo t={m.assistant} subjects={m.subjects} demoLabel={m.common.interactiveDemo} />
          </div>
        </div>
      </section>

      <section data-nav="features" aria-labelledby="widgets-title" className="py-24 sm:py-32">
        <div className="container-page">
          <WidgetsDemo
            t={m.widgets}
            phoneTime={m.phone.time}
            intro={<SectionHeader id="widgets-title" title={m.widgets.title} body={m.widgets.body} />}
          />
        </div>
      </section>

      <section data-nav="features" aria-labelledby="study-title" className="py-24 sm:py-32">
        <div className="container-page">
          <SectionHeader id="study-title" title={m.study.title} body={m.study.body} split />
          <div className="mt-12">
            <StudyToolsDemo t={m.study} />
          </div>
        </div>
      </section>

      <section data-nav="features" aria-labelledby="devices-title" className="py-24 sm:py-32">
        <div className="container-page">
          <div className="mx-auto max-w-[720px] text-center [&_h2]:mx-auto [&_p]:mx-auto">
            <SectionHeader id="devices-title" title={m.devices.title} body={m.devices.body} />
          </div>
          <div className="mt-12">
            <DevicesDemo t={m.devices} />
          </div>
        </div>
      </section>

      <Integrations t={m.integrations} />
      <Privacy t={m.privacy} privacyHref={localePath(lang, "/privacy")} />
      <Pricing t={m.pricing} locale={lang} signUpHref={links.signUp} termsHref={localePath(lang, "/subscription-terms")} />
      <Faq t={m.faq} />
      <FinalCta t={m.cta} />
    </>
  );
}
