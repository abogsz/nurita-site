"use client";

import { useI18n } from "@/lib/i18n";
import { site } from "@/config/site";
import { SectionHeading } from "./Sections";

const FEATURE_ICONS = [
  // transparency — an open formula
  "M4 4h16v16H4V4Zm2 2v12h12V6H6Zm2 2h8v2H8V8Zm0 4h8v2H8v-2Z",
  // one engine, two platforms — linked nodes
  "M12 3a3 3 0 0 1 3 3c0 .4-.1.8-.2 1.1l2.1 2.1c.3-.1.7-.2 1.1-.2a3 3 0 1 1-2.4 4.8l-2.1 2.1c.1.3.2.7.2 1.1a3 3 0 1 1-3-3c.4 0 .8.1 1.1.2l2.1-2.1A3 3 0 0 1 12 3Z",
  // Persian-first — a pen/RTL script hint
  "M4 18h16v2H4v-2Zm14-13 2 2-9 9-3 1 1-3 9-9Z",
  // honest journey — compass
  "M12 2a10 10 0 1 1 0 20 10 10 0 0 1 0-20Zm3.5 6.5-2.1 5.9-5.9 2.1 2.1-5.9 5.9-2.1Z",
];

export function FeaturesSection() {
  const { t } = useI18n();

  return (
    <section className="bg-forest-950 py-16 text-cream-100 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="max-w-2xl">
          <h2 className="text-2xl font-extrabold sm:text-3xl">{t.features.title}</h2>
          <p className="mt-3 leading-7 text-cream-200/80">{t.features.subtitle}</p>
        </div>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {t.features.items.map((item, index) => (
            <div
              key={item.title}
              className="rounded-4xl border border-forest-700/60 bg-forest-900/60 p-7"
            >
              <svg viewBox="0 0 24 24" className="h-7 w-7 fill-amber-accent" aria-hidden>
                <path d={FEATURE_ICONS[index]} />
              </svg>
              <h3 className="mt-5 text-lg font-bold">{item.title}</h3>
              <p className="mt-2 text-sm leading-7 text-cream-200/75">{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

const CHANNEL_CARDS = [
  { key: "telegram", titleKey: "telegramTitle", descKey: "telegramDescription" },
  { key: "instagram", titleKey: "instagramTitle", descKey: "instagramDescription" },
  { key: "youtube", titleKey: "youtubeTitle", descKey: "youtubeDescription" },
] as const;

export function ChannelsSection() {
  const { t } = useI18n();

  return (
    <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
      <SectionHeading title={t.channels.title} subtitle={t.channels.subtitle} />

      <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
        {CHANNEL_CARDS.map((ch) => (
          <a
            key={ch.key}
            href={ch.key === "telegram" ? site.socials.telegram.url : site.socials[ch.key].url}
            target="_blank"
            rel="noopener noreferrer"
            className="group rounded-4xl border border-forest-100 bg-white p-7 shadow-sm transition hover:border-forest-300 hover:shadow-md"
          >
            <h3 className="text-lg font-bold text-forest-800 group-hover:text-forest-600">
              {t.channels[ch.titleKey]}
            </h3>
            <p className="mt-2 text-sm leading-7 text-ink/70">{t.channels[ch.descKey]}</p>
          </a>
        ))}

        <a
          href={site.bot.url}
          target="_blank"
          rel="noopener noreferrer"
          className="group rounded-4xl bg-forest-700 p-7 text-cream-50 shadow-sm transition hover:bg-forest-600"
        >
          <h3 className="text-lg font-bold">{t.channels.botTitle}</h3>
          <p className="mt-2 text-sm leading-7 text-cream-100/85">{t.channels.botDescription}</p>
        </a>
      </div>
    </section>
  );
}
