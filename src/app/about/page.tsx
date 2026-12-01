"use client";

import { useI18n } from "@/lib/i18n";

export default function AboutPage() {
  const { t } = useI18n();
  const ap = t.aboutPage;

  return (
    <div className="mx-auto max-w-3xl px-4 py-14 sm:px-6 sm:py-16">
      <h1 className="text-3xl font-extrabold text-forest-800 sm:text-4xl">{ap.title}</h1>

      <div className="mt-6 space-y-5 leading-8 text-ink/75">
        <p>{ap.body1}</p>
        <p>{ap.body2}</p>
        <p>{ap.body3}</p>
      </div>

      <h2 className="mt-12 text-2xl font-extrabold text-forest-800">{ap.values.title}</h2>
      <div className="mt-6 grid gap-5 sm:grid-cols-3">
        {ap.values.items.map((item) => (
          <div key={item.title} className="rounded-4xl border border-forest-100 bg-white p-6 shadow-sm">
            <h3 className="font-bold text-forest-800">{item.title}</h3>
            <p className="mt-2 text-sm leading-7 text-ink/70">{item.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
