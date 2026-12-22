import Link from "next/link";
import { getMessages, hasLocale } from "@/lib/i18n";
import { lang as rootLang } from "next/root-params";
import { PageShell } from "@/components/PageShell";

export default async function NotFound() {
  const value = await rootLang();
  const locale = value && hasLocale(value) ? value : "en";
  const t = getMessages(locale).pages.notFound;
  return (
    <PageShell title={t.title} lead={t.body}>
      <div className="flex flex-wrap gap-3">
        <Link href={`/${locale}`} className="btn btn-primary">
          {t.home}
        </Link>
        <Link href={`/${locale}/help`} className="btn btn-secondary">
          {t.help}
        </Link>
      </div>
    </PageShell>
  );
}
