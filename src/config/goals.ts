/**
 * Energy-goal presets on top of the maintenance TEE.
 *
 * The bot currently reports maintenance only; these presets are the web-first
 * extension and will be ported back to the bot in phase 1 of the bot plan
 * (see docs/BOT_PLAN.md). Values are conventional adjustments, not medical
 * prescriptions — every result screen must keep the "consult a professional"
 * notice.
 */
export type GoalId = "lose" | "maintain" | "gain";

export interface GoalPreset {
  id: GoalId;
  /** Daily kcal adjustment relative to maintenance TEE */
  calorieDelta: number;
  /** Optional macro-ratio override; undefined keeps the 55/15/30 default */
  macroRatios?: { carbohydrate: number; protein: number; fat: number };
  fa: { label: string; description: string };
  en: { label: string; description: string };
}

export const GOALS: GoalPreset[] = [
  {
    id: "lose",
    calorieDelta: -500,
    fa: { label: "کاهش وزن", description: "حدود ۵۰۰ کیلوکالری کمتر از نیاز نگهدارنده" },
    en: { label: "Weight loss", description: "≈500 kcal below maintenance" },
  },
  {
    id: "maintain",
    calorieDelta: 0,
    fa: { label: "تثبیت وزن", description: "همان انرژی نیاز نگهدارنده" },
    en: { label: "Maintain", description: "Same as maintenance energy" },
  },
  {
    id: "gain",
    calorieDelta: 300,
    fa: { label: "افزایش وزن", description: "حدود ۳۰۰ کیلوکالری بیشتر از نیاز نگهدارنده" },
    en: { label: "Weight gain", description: "≈300 kcal above maintenance" },
  },
];
