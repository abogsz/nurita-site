/**
 * Nurita nutrition engine — the single shared calculation layer.
 *
 * The formulas are a 1:1 mirror of the Telegram bot's `utils/calculations.py`
 * (repo: abogsz/nurita). Any future change must land in BOTH files to keep the
 * bot and the web calculator in sync — see docs/ROADMAP.md (phase 2 introduces
 * a shared spec so this stops being manual).
 */

export type Gender = "male" | "female";

export interface ProfileInput {
  gender: Gender;
  /** Age in years. Bot validation range: 10–120 */
  age: number;
  /** Height in centimeters. Bot validation range: 50–250 */
  height: number;
  /** Weight in kilograms. Bot validation range: 20–300 */
  weight: number;
  /** Physical activity coefficient, see ACTIVITY_LEVELS */
  activityFactor: number;
}

export interface EnergyBreakdown {
  /** Body Mass Index */
  bmi: number;
  /** Basal Metabolic Rate */
  bmr: number;
  /** Physical Activity Energy Expenditure */
  paee: number;
  /** Thermic Effect of Food */
  tef: number;
  /** Total Energy Expenditure (maintenance calories) */
  tee: number;
}

export interface MacroSplit {
  carbohydrate: number;
  protein: number;
  fat: number;
}

export interface NutritionResult extends EnergyBreakdown {
  maintenance: MacroSplit;
}

/** Default macro distribution — same 55/15/30 split the bot uses. */
export const DEFAULT_MACRO_RATIOS = {
  carbohydrate: 0.55,
  protein: 0.15,
  fat: 0.3,
} as const;

const KCAL_PER_GRAM = { carbohydrate: 4, protein: 4, fat: 9 } as const;

export function calculateBmi(weight: number, height: number): number {
  const heightM = height / 100;
  return weight / heightM ** 2;
}

export function calculateBmr(weight: number, gender: Gender): number {
  // Cunningham-style shortcut used by the bot: 24 kcal/kg, 0.95 factor for women.
  return gender === "male" ? 24 * weight : 24 * 0.95 * weight;
}

export function calculatePaee(bmr: number, activityFactor: number): number {
  return bmr * activityFactor;
}

export function calculateTef(bmr: number, paee: number): number {
  return 0.1 * (bmr + paee);
}

export function calculateTee(bmr: number, paee: number, tef: number): number {
  return bmr + paee + tef;
}

export function splitMacros(calories: number, ratios = DEFAULT_MACRO_RATIOS): MacroSplit {
  return {
    carbohydrate: (calories * ratios.carbohydrate) / KCAL_PER_GRAM.carbohydrate,
    protein: (calories * ratios.protein) / KCAL_PER_GRAM.protein,
    fat: (calories * ratios.fat) / KCAL_PER_GRAM.fat,
  };
}

/** Full pipeline: profile → BMI, BMR, PAEE, TEF, TEE and the macro split at maintenance. */
export function calculateNutrition(input: ProfileInput): NutritionResult {
  const bmi = calculateBmi(input.weight, input.height);
  const bmr = calculateBmr(input.weight, input.gender);
  const paee = calculatePaee(bmr, input.activityFactor);
  const tef = calculateTef(bmr, paee);
  const tee = calculateTee(bmr, paee, tef);

  return {
    bmi,
    bmr,
    paee,
    tef,
    tee,
    maintenance: splitMacros(tee),
  };
}

/* ------------------------------------------------------------------ */
/* Validation — same bounds as the bot's utils/validation.py           */
/* ------------------------------------------------------------------ */

export const VALIDATION_BOUNDS = {
  age: { min: 10, max: 120 },
  height: { min: 50, max: 250 },
  weight: { min: 20, max: 300 },
} as const;

export function isValidAge(age: number): boolean {
  return Number.isFinite(age) && Number.isInteger(age)
    ? age >= VALIDATION_BOUNDS.age.min && age <= VALIDATION_BOUNDS.age.max
    : false;
}

export function isValidHeight(height: number): boolean {
  return Number.isFinite(height)
    ? height >= VALIDATION_BOUNDS.height.min && height <= VALIDATION_BOUNDS.height.max
    : false;
}

export function isValidWeight(weight: number): boolean {
  return Number.isFinite(weight)
    ? weight >= VALIDATION_BOUNDS.weight.min && weight <= VALIDATION_BOUNDS.weight.max
    : false;
}

/* ------------------------------------------------------------------ */
/* BMI classification (WHO ranges)                                     */
/* ------------------------------------------------------------------ */

export type BmiCategory =
  | "severeThinness"
  | "thinness"
  | "normal"
  | "overweight"
  | "obeseI"
  | "obeseII"
  | "obeseIII";

export function classifyBmi(bmi: number): BmiCategory {
  if (bmi < 16) return "severeThinness";
  if (bmi < 17) return "thinness";
  if (bmi < 25) return "normal";
  if (bmi < 30) return "overweight";
  if (bmi < 35) return "obeseI";
  if (bmi < 40) return "obeseII";
  return "obeseIII";
}
