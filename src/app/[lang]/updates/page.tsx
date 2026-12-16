import { notFound } from "next/navigation";
import { isLang, meta, siteUrl } from "@/lib/site";
import { locale, t } from "@/lib/i18n";
import Updates from "@/components/Updates";
import { updateCopy, updates } from "@/lib/updates";

/** Campaign badges use the current time, so a one-day cache could keep "Active" up after a window ends. */
export const revalidate = 3600;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  return isLang(lang)
    ? meta(lang, t(lang, "updates"), t(lang, "newsNote"), "updates")
    : {};
}

export default async function Page({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  if (!isLang(lang)) notFound();
  const items = updates;
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    itemListElement: items.map((item, index) => {
      const copy = updateCopy(item, lang);
      return {
        "@type": "ListItem",
        position: index + 1,
        item: {
          "@type": "NewsArticle",
          headline: copy.title,
          datePublished: item.date,
          description: copy.summary,
          url: item.sourceUrl,
          inLanguage: item.title[lang === "zh-cn" ? "zh" : lang] ? locale[lang].html : "en",
          publisher: {
            "@type": "Person",
            name: "Mike Xu",
            url: "https://x.com/mikexuusa",
          },
          mainEntityOfPage: `${siteUrl}/${lang}/updates`,
        },
      };
    }),
  };
  return (
    <main id="main" className="container catalog-page">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <header className="article-header">
        <span className="section-kicker">FeeLens</span>
        <h1>{t(lang, "updates")}</h1>
        <p className="lede">{t(lang, "newsNote")}</p>
      </header>
      <Updates lang={lang} items={items} />
    </main>
  );
}
