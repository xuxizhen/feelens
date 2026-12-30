import type { UpdateItem } from "@/data/updates";

type Campaign = Pick<UpdateItem, "category" | "startsAt" | "endsAt">;
export type LiveStatus = "upcoming" | "active" | "ended";

function statusAt(start: number, end: number, now: number): LiveStatus {
  if (now >= end) return "ended";
  return now < start ? "upcoming" : "active";
}

export function campaignStatus(item: Campaign, now = Date.now()) {
  if (item.category !== "promotion") return null;
  const start = Date.parse(item.startsAt ?? "");
  const end = Date.parse(item.endsAt ?? "");
  if (!(start < end)) return "archive";
  return statusAt(start, end, now);
}

// Only valid, unfinished windows need a browser clock. No polling or server calls.
export function watchCampaign(
  start: number,
  end: number,
  onChange: (status: LiveStatus) => void,
) {
  let timer: number | undefined;
  function refresh() {
    window.clearTimeout(timer);
    const now = Date.now();
    const state = statusAt(start, end, now);
    onChange(state);
    if (state === "ended") return;
    const next = state === "upcoming" ? start : end;
    // Browser timeout delays are signed 32-bit values (~24.8 days).
    timer = window.setTimeout(refresh, Math.min(next - now, 2_147_483_647));
  }
  document.addEventListener("visibilitychange", refresh);
  window.addEventListener("pageshow", refresh);
  refresh();
  return () => {
    window.clearTimeout(timer);
    document.removeEventListener("visibilitychange", refresh);
    window.removeEventListener("pageshow", refresh);
  };
}
