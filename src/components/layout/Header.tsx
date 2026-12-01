"use client";

import Link from "next/link";
import { useI18n } from "@/lib/i18n";
import { site } from "@/config/site";

const NAV_ITEMS = [
  { href: "/", key: "home" },
  { href: "/calculator", key: "calculator" },
  { href: "/services", key: "services" },
  { href: "/about", key: "about" },
] as const;

export function Header() {
  const { t, locale, setLocale } = useI18n();

  return (
    <header className="sticky top-0 z-50 border-b border-forest-100 bg-cream-50/90 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
        <Link href="/" className="flex items-center gap-2">
          <span
            aria-hidden
            className="flex h-9 w-9 items-center justify-center rounded-full bg-forest-700 text-cream-100"
          >
            <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor">
              <path d="M12 21c-4.4-2.3-7.5-5.6-7.5-10A7.5 7.5 0 0 1 12 3.5 7.5 7.5 0 0 1 19.5 11c0 4.4-3.1 7.7-7.5 10Zm0-3.2c2.9-1.7 4.7-4 4.7-6.8a4.7 4.7 0 0 0-4.7-4.7v11.5Z" />
            </svg>
          </span>
          <span className="text-lg font-extrabold tracking-tight text-forest-800">
            {locale === "fa" ? site.nameFa : site.name}
          </span>
        </Link>

        <nav className="hidden items-center gap-1 md:flex">
          {NAV_ITEMS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="rounded-full px-4 py-2 text-sm font-medium text-ink/80 transition hover:bg-forest-100 hover:text-forest-800"
            >
              {t.nav[item.key]}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={site.bot.url}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden rounded-full bg-forest-700 px-4 py-2 text-sm font-semibold text-cream-50 transition hover:bg-forest-600 sm:block"
          >
            {t.nav.bot}
          </a>
          <button
            type="button"
            onClick={() => setLocale(locale === "fa" ? "en" : "fa")}
            className="rounded-full border border-forest-200 px-3 py-2 text-sm font-bold text-forest-700 transition hover:bg-forest-50"
            aria-label="Switch language"
          >
            {t.common.switchLang}
          </button>
        </div>
      </div>

      {/* Mobile nav */}
      <nav className="flex gap-1 overflow-x-auto border-t border-forest-100 px-4 py-2 md:hidden">
        {NAV_ITEMS.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className="whitespace-nowrap rounded-full px-3 py-1.5 text-sm text-ink/70 hover:bg-forest-100"
          >
            {t.nav[item.key]}
          </Link>
        ))}
      </nav>
    </header>
  );
}
