"use client";

import Link from "next/link";
import { useI18n } from "@/lib/i18n";
import { site } from "@/config/site";

const STATUS_STYLES = {
  current: "bg-forest-700 text-cream-50",
  upcoming: "border border-forest-300 text-forest-700",
} as const;

export default function ServicesPage() {
  const { t } = useI18n();
  const sp = t.servicesPage;

  return (
    <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-16">
      <div className="max-w-2xl">
        <h1 className="text-3xl font-extrabold text-forest-800 sm:text-4xl">{sp.title}</h1>
        <p className="mt-4 leading-8 text-ink/70">{sp.intro}</p>
      </div>

      <div className="mt-12 grid gap-6 md:grid-cols-2">
        {sp.items.map((item, index) => {
          // en dictionary mirrors fa shape; the status literal maps to the badge style
          const isCurrent = index === 0;
          return (
            <article
              key={item.title}
              className={`rounded-4xl border p-8 ${
                isCurrent ? "border-forest-200 bg-white shadow-sm" : "border-forest-100 bg-cream-100"
              }`}
            >
              <span
                className={`inline-block rounded-full px-3.5 py-1.5 text-xs font-bold ${
                  isCurrent ? STATUS_STYLES.current : STATUS_STYLES.upcoming
                }`}
              >
                {isCurrent ? sp.current : sp.upcoming}
              </span>
              <h2 className="mt-4 text-xl font-bold text-forest-800">{item.title}</h2>
              <p className="mt-3 text-sm leading-7 text-ink/70">{item.description}</p>
              <ul className="mt-5 space-y-2">
                {item.deliverables.map((d) => (
                  <li key={d} className="flex items-start gap-2 text-sm text-ink/75">
                    <svg viewBox="0 0 20 20" className="mt-1 h-4 w-4 shrink-0 fill-forest-600" aria-hidden>
                      <path d="M10 18a8 8 0 1 1 0-16 8 8 0 0 1 0 16Zm-1.3-4.6 5-5-1.4-1.4-3.6 3.6-1.8-1.8-1.4 1.4 3.2 3.2Z" />
                    </svg>
                    <span>{d}</span>
                  </li>
                ))}
              </ul>
            </article>
          );
        })}
      </div>

      <div className="mt-12 rounded-4xl bg-forest-950 p-8 text-cream-100 sm:p-10">
        <p className="text-xl font-bold">{t.channels.botTitle}</p>
        <p className="mt-3 max-w-xl text-sm leading-7 text-cream-200/80">
          {t.channels.botDescription}
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <a
            href={site.bot.url}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full bg-amber-accent px-7 py-3 text-sm font-bold text-forest-950 transition hover:brightness-110"
          >
            {t.hero.ctaSecondary}
          </a>
          <Link
            href="/calculator"
            className="rounded-full border border-cream-200/40 px-7 py-3 text-sm font-bold text-cream-100 transition hover:bg-cream-100/10"
          >
            {t.hero.ctaPrimary}
          </Link>
        </div>
      </div>
    </div>
  );
}
