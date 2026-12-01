"use client";

import Link from "next/link";
import { useI18n } from "@/lib/i18n";
import { site } from "@/config/site";

export function Hero() {
  const { t } = useI18n();

  return (
    <section className="nurita-hero-bg text-cream-100">
      <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-28">
        <div className="max-w-2xl">
          <span className="inline-flex items-center gap-2 rounded-full border border-forest-400/40 bg-forest-900/50 px-4 py-1.5 text-xs font-medium text-forest-200">
            <span className="h-1.5 w-1.5 rounded-full bg-amber-accent" />
            {t.hero.badge}
          </span>

          <h1 className="mt-6 text-4xl font-extrabold leading-[1.25] sm:text-5xl lg:text-6xl">
            {t.hero.title}{" "}
            <span className="text-amber-accent">{t.hero.titleAccent}</span>
          </h1>

          <p className="mt-6 max-w-xl text-base leading-8 text-cream-200/90 sm:text-lg sm:leading-9">
            {t.hero.subtitle}
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href="/calculator"
              className="rounded-full bg-amber-accent px-7 py-3 text-sm font-bold text-forest-950 transition hover:brightness-110"
            >
              {t.hero.ctaPrimary}
            </Link>
            <a
              href={site.bot.url}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full border border-cream-200/40 px-7 py-3 text-sm font-bold text-cream-100 transition hover:bg-cream-100/10"
            >
              {t.hero.ctaSecondary}
            </a>
          </div>

          <p className="mt-8 text-xs tracking-wide text-cream-200/60">{t.hero.statNote}</p>
        </div>
      </div>
    </section>
  );
}
