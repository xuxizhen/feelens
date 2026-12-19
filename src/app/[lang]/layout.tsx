import Link from "next/link";
import { notFound } from "next/navigation";
import { isLang, siteUrl } from "@/lib/site";
import { langs, locale, t, type MessageKey } from "@/lib/i18n";
import Analytics from "@/components/Analytics";
import SiteHeader from "@/components/SiteHeader";
import localFont from "next/font/local";
import ReferralTracker from "@/components/ReferralTracker";
import StickyInvites from "@/components/StickyInvites";
const inter = localFont({
  src: "../inter-latin.woff2",
  variable: "--font-inter",
  weight: "100 900",
  display: "swap",
});

export function generateStaticParams() {
  return langs.map((lang) => ({ lang }));
}
export default async function Layout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  if (!isLang(lang)) notFound();
  const footer: [string, MessageKey][] = [
    ["fees", "feesPage"],
    ["faq", "faq"],
    ["about", "about"],
    ["affiliate-disclosure", "disclosure"],
    ["privacy", "privacy"],
    ["risk-disclosure", "risks"],
    ["contact", "contact"],
  ];
  return (
    <html className={inter.variable} lang={locale[lang].html} dir={lang === "fa" ? "rtl" : "ltr"}>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "WebSite",
              name: "FeeLens",
              url: siteUrl,
              inLanguage: locale[lang].html,
              publisher: {
                "@type": "Person",
                name: "Mike Xu",
                url: "https://x.com/mikexuusa",
              },
            }).replace(/</g, "\\u003c"),
          }}
        />
        <a className="skip" href="#main">
          {t(lang, "skip")}
        </a>
        <SiteHeader lang={lang} />
        {children}
        <StickyInvites lang={lang} />
        <ReferralTracker />
        <footer className="footer">
          <div className="container">
            <div className="footer-top">
              <div>
                <Link className="site-logo" dir="ltr" href={`/${lang}`}>
                  <span className="site-symbol" aria-hidden="true" />
                  FeeLens
                </Link>
                <p>
                  {t(lang, "by")}{" "}
                  <a
                    href="https://x.com/mikexuusa"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <bdi>Mike Xu ↗</bdi>
                  </a>
                </p>
              </div>
              <div className="footer-links">
                {footer.map(([path, key]) => (
                  <Link key={path} href={`/${lang}/${path}`}>
                    {t(lang, key)}
                  </Link>
                ))}
              </div>
            </div>
            <div className="footer-bottom">
              <p>{t(lang, "footer")}</p>
              <Analytics lang={lang} />
              <span>© {new Date().getFullYear()} FeeLens</span>
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}
