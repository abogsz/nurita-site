"use client";

import Link from "next/link";
import { useI18n } from "@/lib/i18n";
import { Hero } from "./Hero";
import { StepsSection, SectionHeading } from "./Sections";
import { FeaturesSection, ChannelsSection } from "./Features";

export function HomePage() {
  const { t } = useI18n();

  return (
    <>
      <Hero />
      <StepsSection />
      <FeaturesSection />

      {/* Services preview — three concrete offers, pointing to the services page */}
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
        <SectionHeading title={t.services.title} subtitle={t.services.subtitle} />
        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {t.services.preview.map((item) => (
            <div key={item.title} className="rounded-4xl border border-forest-100 bg-white p-7 shadow-sm">
              <h3 className="text-lg font-bold text-forest-800">{item.title}</h3>
              <p className="mt-2 text-sm leading-7 text-ink/70">{item.description}</p>
            </div>
          ))}
        </div>
        <div className="mt-8">
          <Link
            href="/services"
            className="inline-block rounded-full bg-forest-700 px-6 py-3 text-sm font-bold text-cream-50 transition hover:bg-forest-600"
          >
            {t.services.cta}
          </Link>
        </div>
      </section>

      <ChannelsSection />
    </>
  );
}
