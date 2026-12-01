/**
 * Activity levels — 1:1 mirror of the bot's `utils/activity.py`.
 * The `factor` values are the single shared source; labels/descriptions are
 * localized here for the web and in texts/ for the bot.
 */
export interface ActivityLevel {
  id: string;
  /** Physical activity coefficient used in PAEE */
  factor: number;
  fa: { label: string; description: string };
  en: { label: string; description: string };
}

export const ACTIVITY_LEVELS: ActivityLevel[] = [
  {
    id: "very-light",
    factor: 0.3,
    fa: {
      label: "خیلی سبک",
      description:
        "بیشتر روز را نشسته یا کم‌تحرک هستید؛ مثل مطالعه، کار با کامپیوتر و فعالیت‌های روزمره بدون ورزش منظم.",
    },
    en: {
      label: "Very light",
      description:
        "Mostly seated or sedentary days; reading, computer work and daily routines with no regular exercise.",
    },
  },
  {
    id: "light",
    factor: 0.5,
    fa: {
      label: "سبک",
      description:
        "تحرک روزانه و فعالیت سبک دارید؛ مثل پیاده‌روی آرام، کارهای سبک منزل و فعالیت‌های معمول.",
    },
    en: {
      label: "Light",
      description:
        "Some daily movement and light activity; relaxed walking, light housework and ordinary routines.",
    },
  },
  {
    id: "moderate",
    factor: 0.8,
    fa: {
      label: "متوسط",
      description:
        "فعالیت بدنی متوسط دارید؛ مثل پیاده‌روی سریع، دوچرخه‌سواری یا ورزش چند روز در هفته.",
    },
    en: {
      label: "Moderate",
      description:
        "Moderate physical activity; brisk walking, cycling, or working out a few days a week.",
    },
  },
  {
    id: "heavy",
    factor: 1.2,
    fa: {
      label: "سنگین",
      description:
        "فعالیت بدنی زیادی دارید؛ مثل تمرینات سنگین، ورزش منظم یا کار فیزیکی سنگین.",
    },
    en: {
      label: "Heavy",
      description:
        "High physical activity; intense training, regular sport, or heavy manual work.",
    },
  },
  {
    id: "very-heavy",
    factor: 2.0,
    fa: {
      label: "خیلی سنگین",
      description:
        "فعالیت بدنی بسیار شدید و مداوم دارید؛ مثل تمرینات سنگین روزانه یا کارهای فیزیکی بسیار پرفشار.",
    },
    en: {
      label: "Very heavy",
      description:
        "Very intense and constant activity; daily heavy training or extremely demanding physical work.",
    },
  },
];
