import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { notFound } from "next/navigation";
import { isLang, meta } from "@/lib/site";
import { t } from "@/lib/i18n";
import { pairs, exchanges } from "@/lib/exchanges";
import { inviteOrder } from "@/lib/invites";
import ExchangeBrand from "@/components/ExchangeBrand";
import FeeComparison from "@/components/FeeComparison";
import FeeTable from "@/components/FeeTable";
import { InviteCards } from "@/components/InviteCard";

export const revalidate = 86400;
export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  return isLang(lang) ? meta(lang, t(lang, "homeTitle"), t(lang, "intro")) : {};
}

export default async function Home({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  if (!isLang(lang)) notFound();
  return (
    <main id="main" className="fee-home">
      <header className="fee-intro">
        <div>
          <h1>{t(lang, "question")}</h1>
          <p>{t(lang, "compareIntro")}</p>
        </div>
        <a className="source-link" href="#fees">
          {t(lang, "viewSources")} <ArrowUpRight aria-hidden />
        </a>
      </header>
      <FeeComparison lang={lang} />

      <section className="explore" aria-labelledby="explore-heading">
        <h2 id="explore-heading">{t(lang, "explore")}</h2>
        {inviteOrder.map((id) => (
          <Link className="explore-link" key={id} href={`/${lang}/exchanges/${id}`}>
            <ExchangeBrand id={id} />
            <span className="explore-description">{t(lang, `${id}Guide`)}</span>
            <span className="explore-action">
              {t(lang, "viewFees")} <ArrowRight aria-hidden />
            </span>
          </Link>
        ))}
      </section>

      <div className="home-section">
        <FeeTable lang={lang} />
        <p className="guide-links">
          <Link href={`/${lang}/fees`}>{t(lang, "feesPage")} <ArrowRight aria-hidden /></Link>
          <Link href={`/${lang}/faq`}>{t(lang, "faq")} <ArrowRight aria-hidden /></Link>
        </p>
      </div>

      <section className="home-section">
        <h2>{t(lang, "compare")}</h2>
        <p>{t(lang, "calcNote")}</p>
        <div className="pair-links">
          {Object.entries(pairs).map(([slug, ids]) => (
            <Link key={slug} href={`/${lang}/compare/${slug}`}>
              <bdi>{exchanges[ids[0]].name}<small> / </small>{exchanges[ids[1]].name}</bdi>
              <ArrowRight aria-hidden />
            </Link>
          ))}
        </div>
      </section>

      <section className="home-section" id="invites">
        <h2>{t(lang, "navInvites")}</h2>
        <p className="affiliate-line">
          {t(lang, "affiliateLine")}{" "}
          <Link href={`/${lang}/affiliate-disclosure`}>{t(lang, "disclosure")}</Link>
        </p>
        <InviteCards lang={lang} placement="home_hero" />
      </section>

      <section className="editorial-note">
        <div>
          <h2>{t(lang, "sources")}</h2>
          <p>{t(lang, "method")}</p>
          <Link href={`/${lang}/updates`}>{t(lang, "updates")} <ArrowRight aria-hidden /></Link>
        </div>
        <div>
          <h2>{t(lang, "disclosure")}</h2>
          <p>{t(lang, "footer")}</p>
          <Link href={`/${lang}/affiliate-disclosure`}>{t(lang, "disclosure")} <ArrowRight aria-hidden /></Link>
        </div>
      </section>
    </main>
  );
}
