"use client";
import { trackAction } from "./ReferralTracker";
import type { InviteId, Placement } from "@/lib/invites";
import type { Lang } from "@/lib/i18n";
import { useEffect, useState } from "react";

export default function CopyCode({
  exchange,
  placement,
  language,
  code,
  copyLabel,
  copiedLabel,
  name,
}: {
  exchange: InviteId;
  placement: Placement;
  language: Lang;
  code: string;
  copyLabel: string;
  copiedLabel: string;
  name: string;
}) {
  const [copied, setCopied] = useState(false);
  useEffect(() => {
    if (!copied) return;
    const timer = window.setTimeout(() => setCopied(false), 2000);
    return () => window.clearTimeout(timer);
  }, [copied]);
  async function onCopy() {
    let ok = false;
    try {
      await navigator.clipboard.writeText(code);
      ok = true;
    } catch {
      try {
        const area = document.createElement("textarea");
        area.value = code;
        area.setAttribute("readonly", "");
        area.style.position = "fixed";
        area.style.opacity = "0";
        document.body.append(area);
        area.select();
        ok = document.execCommand("copy");
        area.remove();
      } catch {
        ok = false;
      }
    }
    if (ok) {
      setCopied(true);
      trackAction("invite_copy_success", exchange, placement, language);
    }
  }
  const label = copied ? copiedLabel : copyLabel;
  return (
    <button type="button" className="copy-button" onClick={onCopy}>
      {label}
      <span className="sr-only"> {name}</span>
    </button>
  );
}
