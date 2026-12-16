import {
  updateExchanges,
  updateItems,
  type UpdateExchange,
  type UpdateItem,
} from "@/data/updates";
import type { Lang } from "@/lib/i18n";

export type { UpdateExchange, UpdateItem };
export const updateFilters = ["all", ...updateExchanges] as const;
export type UpdateFilter = (typeof updateFilters)[number];

export function compareUpdates(a: UpdateItem, b: UpdateItem) {
  const byDate = b.date.localeCompare(a.date);
  return byDate === 0 ? a.id.localeCompare(b.id) : byDate;
}

export function sortUpdates(items: readonly UpdateItem[]) {
  return [...items].sort(compareUpdates);
}

export const updates = sortUpdates(updateItems);

export function isUpdateFilter(value: string): value is UpdateFilter {
  return updateFilters.includes(value as UpdateFilter);
}

/** Missing or unknown values show every item. Query parsing stays off the server. */
export function updateFilterFromSearch(search: string): UpdateFilter {
  const value = new URLSearchParams(
    search.startsWith("?") ? search.slice(1) : search,
  ).get("exchange");
  return value && isUpdateFilter(value) && value !== "all" ? value : "all";
}

export const updateFilterScript = `(function(){
  var root = document.getElementById("exchange-updates");
  if (!root) return;
  var allowed = {${updateExchanges.map((id) => `${id}:1`).join(",")}};
  function selected() {
    var value = new URLSearchParams(location.search).get("exchange");
    return value && allowed[value] ? value : "all";
  }
  function apply() {
    var filter = selected();
    var shown = 0;
    var items = root.querySelectorAll(".update-item");
    for (var i = 0; i < items.length; i++) {
      var show = filter === "all" || items[i].getAttribute("data-exchange") === filter;
      if (show) {
        items[i].removeAttribute("hidden");
        shown++;
      } else items[i].setAttribute("hidden", "");
    }
    var empty = root.querySelector(".updates-empty");
    if (empty) {
      if (shown === 0) empty.removeAttribute("hidden");
      else empty.setAttribute("hidden", "");
    }
    var links = root.querySelectorAll(".update-filters a");
    for (var j = 0; j < links.length; j++) {
      if (links[j].getAttribute("data-filter") === filter) links[j].setAttribute("aria-current", "page");
      else links[j].removeAttribute("aria-current");
    }
  }
  var nav = root.querySelector(".update-filters");
  if (nav) nav.addEventListener("click", function (event) {
    var node = event.target;
    var link = node && node.closest ? node.closest("a") : null;
    if (!link || !root.contains(link)) return;
    var filter = link.getAttribute("data-filter");
    if (!filter) return;
    event.preventDefault();
    var url = new URL(location.href);
    if (filter === "all") url.searchParams.delete("exchange");
    else url.searchParams.set("exchange", filter);
    history.pushState(null, "", url.pathname + url.search + url.hash);
    apply();
  });
  window.addEventListener("popstate", apply);
  apply();
})();`;

/** Missing or unknown filters show every item. */
export function selectUpdates(
  items: readonly UpdateItem[],
  exchange?: string,
) {
  const sorted = sortUpdates(items);
  if (!exchange || exchange === "all" || !isUpdateFilter(exchange))
    return sorted;
  return sorted.filter((item) => item.exchange === exchange);
}

export function updateCopy(item: UpdateItem, lang: Lang) {
  const key = lang === "zh-cn" ? "zh" : lang;
  return { title: item.title[key] ?? item.title.en, summary: item.summary[key] ?? item.summary.en };
}

export function newestUpdateDate(items: readonly UpdateItem[] = updates) {
  return sortUpdates(items)[0]?.date ?? "";
}

/** Derived from the UTC window. The updates page is cached for an hour. */
export function campaignStatus(item: UpdateItem, now = Date.now()) {
  if (item.category !== "promotion") return null;
  if (!item.startsAt || !item.endsAt) return "archive";
  if (now >= Date.parse(item.endsAt)) return "ended";
  if (now < Date.parse(item.startsAt)) return "upcoming";
  return "active";
}
export function latestReviewDate(items: readonly UpdateItem[] = updates) {
  return items.reduce((date, item) => [date, item.date, item.checkedAt ?? ""].sort().at(-1)!, "");
}
