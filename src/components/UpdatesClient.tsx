"use client";

import { useEffect, useState } from "react";
import { watchCampaign, type LiveStatus } from "@/lib/campaign";

export function CampaignBadge({
  startsAt, endsAt, labels,
}: {
  startsAt: string;
  endsAt: string;
  labels: Record<LiveStatus, string>;
}) {
  // Cached HTML and the initial render show only the UTC window, never a stale badge.
  const [status, setStatus] = useState<LiveStatus | null>(null);
  useEffect(
    () => watchCampaign(Date.parse(startsAt), Date.parse(endsAt), setStatus),
    [startsAt, endsAt],
  );
  return status ? <span className={`tag status-${status}`}>{labels[status]}</span> : null;
}

// Apply the query after hydration, including when arriving via client-side navigation.
// Only the controls ship to the browser. The full feed stays in the server component.
export function UpdateFilter() {
  useEffect(() => {
    const root = document.getElementById("exchange-updates");
    const nav = document.getElementById("update-filter");
    if (!root || !nav) return;
    const links = Array.from(nav.querySelectorAll<HTMLAnchorElement>("a[data-filter]"));
    const items = root.querySelectorAll<HTMLElement>(".update-item");
    const empty = root.querySelector<HTMLElement>(".updates-empty");
    function apply() {
      const value = new URLSearchParams(location.search).get("exchange");
      const filter = links.find((link) => link.dataset.filter === value)?.dataset.filter ?? "all";
      let shown = 0;
      for (const item of items) {
        item.hidden = filter !== "all" && item.dataset.exchange !== filter;
        if (!item.hidden) shown++;
      }
      if (empty) empty.hidden = shown > 0;
      for (const link of links) {
        if (link.dataset.filter === filter) link.setAttribute("aria-current", "page");
        else link.removeAttribute("aria-current");
      }
    }
    function select(event: MouseEvent) {
      if (event.button || event.ctrlKey || event.metaKey || event.altKey || event.shiftKey) return;
      const link = event.target instanceof Element ? event.target.closest("a") : null;
      const filter = link?.dataset.filter;
      if (!filter) return;
      event.preventDefault();
      const url = new URL(location.href);
      if (filter === "all") url.searchParams.delete("exchange");
      else url.searchParams.set("exchange", filter);
      history.pushState(null, "", url.pathname + url.search + url.hash);
      apply();
    }
    nav.addEventListener("click", select);
    window.addEventListener("popstate", apply);
    apply();
    return () => {
      nav.removeEventListener("click", select);
      window.removeEventListener("popstate", apply);
    };
  }, []);
  return null;
}
