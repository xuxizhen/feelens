"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { t, type Lang } from "@/lib/i18n";
import LanguageSwitcher from "./LanguageSwitcher";

const links = [
  ["exchanges", "exchanges"],
  ["compare", "compare"],
  ["referrals", "navInvites"],
  ["updates", "navUpdates"],
] as const;

export default function SiteHeader({ lang }: { lang: Lang }) {
  const path = usePathname();
  const part = path.split("/")[2];
  const current = !part || part === "fees" ? "compare" : part;
  const [open, setOpen] = useState(false);
  const control = useRef<HTMLButtonElement>(null);
  const header = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!open) return;
    function outside(event: Event) {
      if (!header.current?.contains(event.target as Node)) setOpen(false);
    }
    function escape(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpen(false);
        control.current?.focus();
      }
    }
    const desktop = matchMedia("(min-width: 901px)");
    function collapse() { setOpen(false); }
    desktop.addEventListener("change", collapse);
    document.addEventListener("pointerdown", outside);
    document.addEventListener("focusin", outside);
    document.addEventListener("keydown", escape);
    return () => {
      desktop.removeEventListener("change", collapse);
      document.removeEventListener("pointerdown", outside);
      document.removeEventListener("focusin", outside);
      document.removeEventListener("keydown", escape);
    };
  }, [open]);

  return (
    <header className="site-header" ref={header}>
      <div className="site-bar">
        <Link className="site-logo" dir="ltr" href={`/${lang}`} onClick={() => setOpen(false)}>
          <span className="site-symbol" aria-hidden="true" />
          FeeLens
        </Link>
        <div className="site-tools">
          <LanguageSwitcher lang={lang} />
          <button ref={control} type="button" className="menu-toggle"
            aria-controls="site-links" aria-expanded={open} aria-label={t(lang, "menu")}
            onClick={() => setOpen(!open)}>
            {open ? <X size={23} aria-hidden /> : <Menu size={23} aria-hidden />}
          </button>
        </div>
        <nav id="site-links" className="site-links" data-open={open} aria-label={t(lang, "menu")}>
          {links.map(([slug, label]) => (
            <Link key={slug} href={`/${lang}/${slug}`} onClick={() => setOpen(false)}
              aria-current={current === slug ? (part === slug && !path.split("/")[3] ? "page" : "true") : undefined}>
              {t(lang, label)}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
