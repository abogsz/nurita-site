"use client";

import { useI18n, useNumberFormat } from "@/lib/i18n";
import { GOALS, type GoalId } from "@/config/goals";
import { classifyBmi, splitMacros, type NutritionResult } from "@/lib/nutrition";
import { site } from "@/config/site";

const BMI_SCALE = [
  { limit: 16, key: "severeThinness" },
  { limit: 17, key: "thinness" },
  { limit: 25, key: "normal" },
  { limit: 30, key: "overweight" },
  { limit: 35, key: "obeseI" },
  { limit: 40, key: "obeseII" },
] as const;

export function ResultCard({
  result,
  goal,
  onGoalChange,
  targetKcal,
  onReset,
}: {
  result: NutritionResult;
  goal: GoalId;
  onGoalChange: (goal: GoalId) => void;
  targetKcal: number;
  onReset: () => void;
}) {
  const { t, locale } = useI18n();
  const fmt = useNumberFormat();
  const bmiCategory = classifyBmi(result.bmi);
  const macros = splitMacros(targetKcal);

  const macroRows = [
    { key: "carbohydrate", value: macros.carbohydrate, pct: 55, bar: "bg-forest-500" },
    { key: "protein", value: macros.protein, pct: 15, bar: "bg-amber-accent" },
    { key: "fat", value: macros.fat, pct: 30, bar: "bg-forest-800" },
  ] as const;

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      {/* Goal switcher — numbers update live */}
      <div className="rounded-4xl border border-forest-100 bg-white p-6 shadow-sm sm:p-7">
        <p className="text-lg font-bold text-forest-800">{t.calculator.goal.title}</p>
        <p className="mt-1 text-sm text-ink/65">{t.calculator.goal.subtitle}</p>
        <div className="mt-5 grid grid-cols-3 gap-3">
          {GOALS.map((g) => (
            <button
              key={g.id}
              type="button"
              onClick={() => onGoalChange(g.id)}
              className={`rounded-2xl border-2 px-3 py-3 text-sm font-bold transition ${
                goal === g.id
                  ? "border-forest-600 bg-forest-50 text-forest-800"
                  : "border-forest-100 text-ink/60 hover:border-forest-300"
              }`}
            >
              {g[locale].label}
            </button>
          ))}
        </div>
      </div>

      {/* Main numbers */}
      <div className="nurita-hero-bg rounded-4xl p-8 text-cream-50 sm:p-10">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="text-sm text-cream-200/70">{t.calculator.result.tee}</p>
            <p className="mt-1 text-5xl font-extrabold text-amber-accent sm:text-6xl">
              {fmt(targetKcal)}
            </p>
            <p className="mt-1 text-sm text-cream-200/70">
              {t.calculator.result.kcal} · {t.calculator.result.perDay}
            </p>
          </div>
          <div className="text-end">
            <p className="text-sm text-cream-200/70">{t.calculator.result.bmi}</p>
            <p className="mt-1 text-3xl font-extrabold">{fmt(result.bmi, 1)}</p>
            <p className="mt-1 text-xs text-cream-200/80">{t.calculator.bmi[bmiCategory]}</p>
          </div>
        </div>
      </div>

      {/* Energy breakdown */}
      <div className="rounded-4xl border border-forest-100 bg-white p-7 shadow-sm sm:p-9">
        <h3 className="text-lg font-bold text-forest-800">{t.calculator.result.energySection}</h3>
        <dl className="mt-5 divide-y divide-forest-100">
          {(
            [
              ["bmr", result.bmr],
              ["paee", result.paee],
              ["tef", result.tef],
              ["tee", result.tee],
            ] as const
          ).map(([key, value]) => (
            <div key={key} className="flex items-center justify-between py-3.5">
              <dt className="text-sm text-ink/70">{t.calculator.result[key]}</dt>
              <dd className="text-sm font-bold text-forest-800">
                {fmt(value)} <span className="font-normal text-ink/50">{t.calculator.result.kcal}</span>
              </dd>
            </div>
          ))}
        </dl>
      </div>

      {/* Macros */}
      <div className="rounded-4xl border border-forest-100 bg-white p-7 shadow-sm sm:p-9">
        <h3 className="text-lg font-bold text-forest-800">{t.calculator.result.macrosSection}</h3>
        <div className="mt-5 space-y-5">
          {macroRows.map((row) => (
            <div key={row.key}>
              <div className="flex items-center justify-between text-sm">
                <span className="font-bold text-forest-800">{t.calculator.result[row.key]}</span>
                <span className="text-ink/70">
                  <span className="font-bold text-forest-800">{fmt(row.value)}</span>{" "}
                  {t.calculator.result.gram} · {fmt(row.pct)}{locale === "fa" ? "٪" : "%"}
                </span>
              </div>
              <div className="mt-2 h-2.5 overflow-hidden rounded-full bg-forest-100">
                <div className={`h-full rounded-full ${row.bar}`} style={{ width: `${row.pct}%` }} />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Disclaimer + CTA */}
      <div className="rounded-4xl border border-cream-300 bg-cream-100 p-7">
        <p className="text-sm leading-7 text-ink/70">{t.calculator.result.disclaimer}</p>
        <div className="mt-5 flex flex-wrap items-center gap-3">
          <a
            href={site.bot.url}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full bg-forest-700 px-6 py-3 text-sm font-bold text-cream-50 transition hover:bg-forest-600"
          >
            {t.calculator.result.share}
          </a>
          <button
            type="button"
            onClick={onReset}
            className="rounded-full border border-forest-200 px-6 py-3 text-sm font-bold text-forest-700 transition hover:bg-forest-50"
          >
            {t.calculator.again}
          </button>
        </div>
      </div>
    </div>
  );
}
