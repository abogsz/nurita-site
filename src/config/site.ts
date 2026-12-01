/**
 * Single source of truth for brand identity and external links.
 * Keep every URL here so swapping placeholders for real handles is a one-file change.
 */
export const site = {
  name: "Nurita",
  nameFa: "نوریتا",
  tagline: {
    en: "Nutrition, calculated honestly.",
    fa: "تغذیه، با محاسبه‌ی دقیق.",
  },
  description: {
    en: "Nurita is a nutrition and diet-therapy platform: a science-based macro calculator, a Telegram bot, and personalized counseling.",
    fa: "نوریتا یک پلتفرم مشاوره تغذیه و رژیم‌درمانی است: ماشین‌حساب علمی درشت‌مغذی، ربات تلگرام و مشاوره شخصی‌سازی‌شده.",
  },
  url: "https://nurita.example.com", // TODO: replace with the real domain
  bot: {
    username: "nurita_bot", // TODO: replace with the real bot username
    url: "https://t.me/nurita_bot", // TODO
  },
  socials: {
    telegram: {
      label: "Telegram Channel",
      url: "https://t.me/nurita_channel", // TODO
    },
    instagram: {
      label: "Instagram",
      url: "https://instagram.com/nurita.official", // TODO
    },
    youtube: {
      label: "YouTube",
      url: "https://youtube.com/@nurita", // TODO
    },
  },
  contact: {
    email: "hello@nurita.example.com", // TODO
  },
} as const;

export type Site = typeof site;
