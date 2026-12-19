import Link from "next/link";
import { notFound } from "next/navigation";
import { isLang, meta, siteUrl } from "@/lib/site";
import { t, locale } from "@/lib/i18n";
import { exchangeIds, exchanges, isExchange } from "@/lib/exchanges";
import { Offer, Sources } from "@/components/ExchangeContent";
import { InviteCard } from "@/components/InviteCard";
export function generateStaticParams() {
  return exchangeIds.map((exchange) => ({ exchange }));
}
export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string; exchange: string }>;
}) {
  const { lang, exchange } = await params;
  return isLang(lang) && isExchange(exchange)
    ? meta(
        lang,
        lang === "pt" && exchange === "okx"
          ? "Taxas da OKX para spot e futuros | Maker e taker"
          : `${exchanges[exchange].name} · ${t(lang, "exchanges")}`,
        lang === "pt" && exchange === "okx"
          ? "Compare as taxas maker e taker da OKX para spot e futuros. Veja a data da consulta e confirme a taxa do seu par na tabela oficial."
          : exchanges[exchange].products[lang],
        `exchanges/${exchange}`,
      )
    : {};
}
export default async function Page({
  params,
}: {
  params: Promise<{ lang: string; exchange: string }>;
}) {
  const { lang, exchange } = await params;
  if (!isLang(lang) || !isExchange(exchange)) notFound();
  const e = exchanges[exchange];
  return (
    <main id="main" className="container catalog-page">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Article",
            headline: `${e.name} · ${t(lang, "exchanges")}`,
            inLanguage: locale[lang].html,
            dateModified: e.checked,
            author: {
              "@type": "Person",
              name: "Mike Xu",
              url: "https://x.com/mikexuusa",
            },
            mainEntityOfPage: `${siteUrl}/${lang}/exchanges/${exchange}`,
          }).replace(/</g, "\\u003c"),
        }}
      />
      <div className="breadcrumbs">
        <Link href={`/${lang}/exchanges`}>{t(lang, "exchanges")}</Link> /{" "}
        {e.name}
      </div>
      <header className="article-header">
        <span className="section-kicker">{t(lang, "exchanges")}</span>
        <h1>
          {lang === "pt" && exchange === "okx"
            ? "Taxas da OKX para spot e futuros"
            : e.name}
        </h1>
        <p className="lede">{e.products[lang]}</p>
      </header>
      <InviteCard
        lang={lang}
        id={exchange}
        placement="exchange_page"
        detailHref={`/${lang}/referrals/${exchange}`}
        detailLabel={t(lang, "offers")}
        single
      />
      <div className="profile-grid">
        <article>
          <h2>{t(lang, "costs")}</h2>
          <p>{e.costs[lang]}</p>
          <p>{t(lang, "method")}</p>
          <a href={e.fee} target="_blank" rel="noopener noreferrer">
            {t(lang, "official")} ↗
          </a>
          <h2>{t(lang, "risks")}</h2>
          <p>{t(lang, "eligibility")}</p>
          <span className="guide-links">
            <Link href={`/${lang}/fees`}>{t(lang, "feesPage")} ↗</Link>
            <Link href={`/${lang}/compare`}>{t(lang, "compare")} ↗</Link>
          </span>
        </article>
        <Offer lang={lang} id={exchange} />
      </div>
      <Sources lang={lang} ids={[exchange]} />
    </main>
  );
}
