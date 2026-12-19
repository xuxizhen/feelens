"use client";
import { Globe, ChevronDown } from "lucide-react";
import { usePathname, useRouter } from "next/navigation";
import { langs, locale, t, type Lang } from "@/lib/i18n";

export default function LanguageSwitcher({ lang }: { lang: Lang }) {
  const path = usePathname();
  const router = useRouter();
  return (
    <label className="language-select" dir="ltr">
      <Globe aria-hidden strokeWidth={1.6} />
      <span aria-hidden>{lang === "zh-cn" ? "简中" : lang.toUpperCase()}</span>
      <ChevronDown aria-hidden strokeWidth={1.9} />
      <select
        aria-label={`${t(lang, "language")} · ${locale[lang].label}`}
        value={lang}
        onChange={(event) => {
          const next = path.replace(/^\/[^/]+/, `/${event.target.value}`);
          router.push(next + window.location.search + window.location.hash);
        }}
      >
        {langs.map((l) => (
          <option key={l} value={l} lang={locale[l].html}>
            {locale[l].label}
          </option>
        ))}
      </select>
    </label>
  );
}
