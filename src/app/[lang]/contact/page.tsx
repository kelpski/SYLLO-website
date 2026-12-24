import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Mail, ShieldCheck } from "lucide-react";
import { PageShell } from "@/components/PageShell";
import { getMessages, hasLocale, localePath } from "@/lib/i18n";
import { contactEmail } from "@/lib/env";
import { pageMetadata } from "@/lib/seo";

export async function generateMetadata({ params }: PageProps<"/[lang]/contact">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const t = getMessages(lang).pages.contact;
  return pageMetadata(lang, "/contact", t.title, t.description);
}

export default async function ContactPage({ params }: PageProps<"/[lang]/contact">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const t = getMessages(lang).pages.contact;
  return (
    <PageShell title={t.title} lead={t.lead}>
      <div className="grid max-w-[860px] grid-cols-1 gap-4 md:grid-cols-2">
        <div className="surface rounded-[24px] p-7">
          <Mail size={22} className="text-lavender" aria-hidden />
          {contactEmail ? (
            <>
              <h2 className="mt-4 text-[1.125rem] font-semibold">{t.emailLabel}</h2>
              <a href={`mailto:${contactEmail}`} className="mt-2 block text-[1.0625rem] text-lavender underline-offset-4 hover:underline">
                {contactEmail}
              </a>
              <p className="mt-3 text-[0.9375rem] text-ink-2">{t.emailNote}</p>
            </>
          ) : (
            <>
              <h2 className="mt-4 text-[1.125rem] font-semibold">{t.unavailableTitle}</h2>
              <p className="mt-2 text-[0.9375rem] leading-relaxed text-ink-2">{t.unavailableBody}</p>
              <Link href={localePath(lang, "/help")} className="btn btn-secondary btn-sm mt-5">
                {t.helpCta}
              </Link>
            </>
          )}
        </div>
        <div className="rounded-[24px] border border-line p-7">
          <ShieldCheck size={22} className="text-mint" aria-hidden />
          <h2 className="mt-4 text-[1.125rem] font-semibold">{t.privacyTitle}</h2>
          <p className="mt-2 text-[0.9375rem] leading-relaxed text-ink-2">{t.privacyBody}</p>
        </div>
      </div>
    </PageShell>
  );
}
