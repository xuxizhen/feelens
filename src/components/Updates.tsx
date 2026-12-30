import { exchanges } from "@/lib/exchanges";
import { t, type Lang } from "@/lib/i18n";
import { inviteOrder } from "@/lib/invites";
import {
  campaignStatus,
  updateFilters,
  updateCopy,
  type UpdateItem,
} from "@/lib/updates";
import ExchangeLink from "./ExchangeLink";
import { CampaignBadge, UpdateFilter } from "./UpdatesClient";

const categoryKey = {
  listing: "categoryListing",
  fees: "categoryFees",
  product: "categoryProduct",
  promotion: "categoryPromotion",
  regulatory: "categoryRegulatory",
  other: "categoryOther",
} as const;

export default function Updates({
  lang,
  items,
}: {
  lang: Lang;
  items: readonly UpdateItem[];
}) {
  return (
    <>
    <div className="updates-layout" id="exchange-updates">
      <div>
        <nav id="update-filter" className="update-filters" aria-label={t(lang, "filterByExchange")}>
          {updateFilters.map((id) => {
            const href =
              id === "all"
                ? `/${lang}/updates`
                : `/${lang}/updates?exchange=${id}`;
            return (
              <a
                key={id}
                href={href}
                data-filter={id}
                aria-current={id === "all" ? "page" : undefined}
              >
                {id === "all" ? t(lang, "filterAll") : exchanges[id].name}
              </a>
            );
          })}
        </nav>
        <p className="updates-empty" hidden={items.length > 0}>
          {t(lang, "noUpdates")}
        </p>
        <div className="updates-list">
          {items.map((item) => {
            const copy = updateCopy(item, lang);
            const state = campaignStatus(item);
            return (
              <article
                className="update-item"
                key={item.id}
                data-exchange={item.exchange}
              >
                <div className="update-date">
                  <strong>{exchanges[item.exchange].name}</strong>
                  <time dateTime={item.date}>{item.date}</time>
                  <span className="category-badge">
                    {t(lang, categoryKey[item.category])}
                  </span>
                </div>
                <div>
                  <h2>{copy.title}</h2>
                  {state === "archive" || state === "ended" ? (
                    <span className={`tag status-${state}`}>{t(lang, state)}</span>
                  ) : state && item.startsAt && item.endsAt ? (
                    <CampaignBadge
                      startsAt={item.startsAt}
                      endsAt={item.endsAt}
                      labels={{
                        upcoming: t(lang, "upcoming"),
                        active: t(lang, "active"),
                        ended: t(lang, "ended"),
                      }}
                    />
                  ) : null}
                  {item.startsAt && item.endsAt && <p><small>{t(lang, "window")}: <bdi>{item.startsAt} — {item.endsAt}</bdi></small></p>}
                  {item.checkedAt && <p><small>{t(lang, "checked")}: <time dateTime={item.checkedAt}>{item.checkedAt}</time></small></p>}
                  <p>{copy.summary}</p>
                  <a
                    href={item.sourceUrl}
                    target="_blank"
                    rel="nofollow noopener"
                  >
                    {t(lang, "source")} <span aria-hidden="true">↗</span>
                    <span className="sr-only"> {copy.title}</span>
                  </a>
                </div>
              </article>
            );
          })}
        </div>
      </div>
      <aside className="updates-invites">
        <h2>{t(lang, "offers")}</h2>
        <ul>
          {inviteOrder.map((id) => (
            <li key={id}>
              <strong>{exchanges[id].name}</strong>
              <ExchangeLink lang={lang} id={id} placement="updates_page" />
            </li>
          ))}
        </ul>
      </aside>
    </div>
    <UpdateFilter />
    </>
  );
}
