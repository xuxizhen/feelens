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

export { campaignStatus } from "./campaign";

export function latestReviewDate(items: readonly UpdateItem[] = updates) {
  return items.reduce((date, item) => [date, item.date, item.checkedAt ?? ""].sort().at(-1)!, "");
}
