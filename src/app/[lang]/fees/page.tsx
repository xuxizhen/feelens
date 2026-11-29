import Link from "next/link";
import { notFound } from "next/navigation";
import { isLang, meta } from "@/lib/site";
import { t } from "@/lib/i18n";
import { exchanges, pairs } from "@/lib/exchanges";
import guides from "@/content/guides.json";
import FeeComparison from "@/components/FeeComparison";
import FeeTable from "@/components/FeeTable";
export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  return isLang(lang)
    ? meta(lang, guides.fees.title[lang], guides.fees.description[lang], "fees")
    : {};
}
export default async function Page({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  if (!isLang(lang)) notFound();
  const copy = guides.fees;
  return (
    <main id="main" className="container catalog-page">
      <header className="article-header">
        <span className="section-kicker">{t(lang, "feesPage")}</span>
        <h1>{copy.title[lang]}</h1>
        <p className="lede">{copy.intro[lang]}</p>
      </header>
      {copy.sections.map((section) => (
        <section key={section.title.en}>
          <h2>{section.title[lang]}</h2>
          <p>{section.body[lang]}</p>
        </section>
      ))}
      <FeeTable lang={lang} />
      <FeeComparison lang={lang} />
      <h2>{t(lang, "compare")}</h2>
      <p className="guide-links">
        <Link href={`/${lang}/compare`}>{t(lang, "compare")} ↗</Link>
        <Link href={`/${lang}/faq`}>{t(lang, "faq")} ↗</Link>
        <Link href={`/${lang}/referrals`}>{t(lang, "offers")} ↗</Link>
        <Link href={`/${lang}/risk-disclosure`}>{t(lang, "risks")} ↗</Link>
        <Link href={`/${lang}/exchanges`}>{t(lang, "exchanges")} ↗</Link>
      </p>
      <div className="pair-links">
        {Object.entries(pairs).map(([slug, ids]) => (
          <Link key={slug} href={`/${lang}/compare/${slug}`}>
            {exchanges[ids[0]].name} / {exchanges[ids[1]].name} ↗
          </Link>
        ))}
      </div>
    </main>
  );
}
