"use client";

import type { ReactNode } from "react";
import { useI18n } from "@/lib/i18n";

export function SectionHeading({ title, subtitle }: { title: string; subtitle?: string }) {
  return (
    <div className="max-w-2xl">
      <h2 className="text-2xl font-extrabold text-forest-800 sm:text-3xl">{title}</h2>
      {subtitle ? <p className="mt-3 leading-7 text-ink/70">{subtitle}</p> : null}
    </div>
  );
}

export function CardGrid({ children }: { children: ReactNode }) {
  return <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">{children}</div>;
}

/** Numbered "how it works" strip with an organic timeline feel. */
export function StepsSection() {
  const { t, locale } = useI18n();
  const fmt = new Intl.NumberFormat(locale === "fa" ? "fa-IR" : "en-US");

  return (
    <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
      <SectionHeading title={t.steps.title} subtitle={t.steps.subtitle} />
      <ol className="mt-10 grid gap-6 md:grid-cols-3">
        {t.steps.items.map((item, index) => (
          <li
            key={item.title}
            className="relative rounded-4xl border border-forest-100 bg-white p-7 shadow-sm"
          >
            <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-forest-700 text-lg font-extrabold text-cream-100">
              {fmt.format(index + 1)}
            </span>
            <h3 className="mt-5 text-lg font-bold text-forest-800">{item.title}</h3>
            <p className="mt-2 text-sm leading-7 text-ink/70">{item.description}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
