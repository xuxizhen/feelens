import Link from "next/link";
import { notFound } from "next/navigation";
import { isLang, meta } from "@/lib/site";
import { t } from "@/lib/i18n";
import guides from "@/content/guides.json";
export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  return isLang(lang)
    ? meta(lang, guides.faq.title[lang], guides.faq.description[lang], "faq")
    : {};
}
export default async function Page({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  if (!isLang(lang)) notFound();
  const copy = guides.faq;
  const schema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: copy.items.map((item) => ({
      "@type": "Question",
      name: item.q[lang],
      acceptedAnswer: { "@type": "Answer", text: item.a[lang] },
    })),
  };
  return (
    <main id="main" className="container catalog-page">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(schema).replace(/</g, "\\u003c"),
        }}
      />
      <header className="article-header">
        <span className="section-kicker">{t(lang, "faq")}</span>
        <h1>{copy.title[lang]}</h1>
        <p className="lede">{copy.intro[lang]}</p>
      </header>
      <div className="faq-list">
        {copy.items.map((item) => (
          <article key={item.q.en}>
            <h2>{item.q[lang]}</h2>
            <p>{item.a[lang]}</p>
          </article>
        ))}
      </div>
      <p className="guide-links">
        <Link href={`/${lang}/fees`}>{t(lang, "feesPage")} ↗</Link>
        <Link href={`/${lang}/compare`}>{t(lang, "compare")} ↗</Link>
        <Link href={`/${lang}/referrals`}>{t(lang, "offers")} ↗</Link>
        <Link href={`/${lang}/risk-disclosure`}>{t(lang, "risks")} ↗</Link>
        <Link href={`/${lang}/affiliate-disclosure`}>
          {t(lang, "disclosure")} ↗
        </Link>
        <Link href={`/${lang}/contact`}>{t(lang, "contact")} ↗</Link>
      </p>
    </main>
  );
}
