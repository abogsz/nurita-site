"use client";

import Link from "next/link";
import { useI18n } from "@/lib/i18n";
import { site } from "@/config/site";

const CHANNELS = [
  { key: "telegram", url: site.socials.telegram.url, name: "Telegram" },
  { key: "instagram", url: site.socials.instagram.url, name: "Instagram" },
  { key: "youtube", url: site.socials.youtube.url, name: "YouTube" },
] as const;

export function Footer() {
  const { t } = useI18n();

  return (
    <footer className="border-t border-forest-100 bg-cream-100">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-12 sm:px-6 md:grid-cols-4">
        <div className="md:col-span-2">
          <p className="text-lg font-extrabold text-forest-800">
            {t.common.brandNote}
          </p>
          <p className="mt-3 max-w-sm text-sm leading-6 text-ink/70">{t.footer.blurb}</p>
        </div>

        <div>
          <p className="text-sm font-bold text-forest-800">{t.footer.linksTitle}</p>
          <ul className="mt-3 space-y-2 text-sm text-ink/70">
            <li><Link href="/calculator" className="hover:text-forest-700">{t.nav.calculator}</Link></li>
            <li><Link href="/services" className="hover:text-forest-700">{t.nav.services}</Link></li>
            <li><Link href="/about" className="hover:text-forest-700">{t.nav.about}</Link></li>
            <li>
              <a href={site.bot.url} target="_blank" rel="noopener noreferrer" className="hover:text-forest-700">
                {t.nav.bot}
              </a>
            </li>
          </ul>
        </div>

        <div>
          <p className="text-sm font-bold text-forest-800">{t.footer.channelsTitle}</p>
          <ul className="mt-3 space-y-2 text-sm text-ink/70">
            {CHANNELS.map((ch) => (
              <li key={ch.key}>
                <a href={ch.url} target="_blank" rel="noopener noreferrer" className="hover:text-forest-700">
                  {ch.name}
                </a>
              </li>
            ))}
          </ul>
          <p className="mt-4 text-sm font-bold text-forest-800">{t.footer.contactTitle}</p>
          <a
            href={`mailto:${site.contact.email}`}
            className="mt-2 block text-sm text-ink/70 hover:text-forest-700"
          >
            {site.contact.email}
          </a>
        </div>
      </div>

      <div className="border-t border-forest-100 px-4 py-5 text-center sm:px-6">
        <p className="mx-auto max-w-2xl text-xs leading-5 text-ink/55">{t.footer.disclaimer}</p>
        <p className="mt-2 text-xs text-ink/45">
          © {new Date().getFullYear()} Nurita — {t.footer.rights}
        </p>
      </div>
    </footer>
  );
}
