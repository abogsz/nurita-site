"use client";

import { useMemo, useState } from "react";
import { useI18n, useNumberFormat } from "@/lib/i18n";
import { ACTIVITY_LEVELS } from "@/config/activity";
import { GOALS, type GoalId } from "@/config/goals";
import {
  calculateNutrition,
  isValidAge,
  isValidHeight,
  isValidWeight,
  type Gender,
  type NutritionResult,
} from "@/lib/nutrition";
import { ResultCard } from "./ResultCard";

type Step = 1 | 2 | 3;

interface FormState {
  gender: Gender | "";
  age: string;
  height: string;
  weight: string;
  activityId: string;
}

const INITIAL_STATE: FormState = { gender: "", age: "", height: "", weight: "", activityId: "" };

export function CalculatorView() {
  const { t, locale } = useI18n();
  const fmt = useNumberFormat();

  const [step, setStep] = useState<Step>(1);
  const [form, setForm] = useState<FormState>(INITIAL_STATE);
  const [touched, setTouched] = useState(false);
  const [result, setResult] = useState<NutritionResult | null>(null);
  const [goal, setGoal] = useState<GoalId>("maintain");

  const errors = useMemo(() => {
    const age = Number(form.age);
    const height = Number(form.height);
    const weight = Number(form.weight);
    return {
      gender: form.gender === "" ? t.calculator.errors.gender : null,
      age: form.age === "" || !isValidAge(age) ? t.calculator.errors.age : null,
      height: form.height === "" || !isValidHeight(height) ? t.calculator.errors.height : null,
      weight: form.weight === "" || !isValidWeight(weight) ? t.calculator.errors.weight : null,
      activity: form.activityId === "" ? t.calculator.errors.activity : null,
    };
  }, [form, t]);

  const stepError =
    step === 1
      ? errors.gender
      : step === 2
        ? errors.age || errors.height || errors.weight
        : errors.activity;

  function goNext() {
    if (stepError) {
      setTouched(true);
      return;
    }
    setTouched(false);
    setStep((prev) => Math.min(3, prev + 1) as Step);
  }

  function submit() {
    if (errors.weight) {
      setTouched(true);
      return;
    }
    const activity = ACTIVITY_LEVELS.find((a) => a.id === form.activityId);
    if (!activity || form.gender === "") return;

    setResult(
      calculateNutrition({
        gender: form.gender,
        age: Number(form.age),
        height: Number(form.height),
        weight: Number(form.weight),
        activityFactor: activity.factor,
      }),
    );
  }

  function reset() {
    setForm(INITIAL_STATE);
    setResult(null);
    setGoal("maintain");
    setStep(1);
    setTouched(false);
  }

  if (result) {
    const preset = GOALS.find((g) => g.id === goal)!;
    return (
      <ResultCard
        result={result}
        goal={goal}
        onGoalChange={setGoal}
        targetKcal={result.tee + preset.calorieDelta}
        onReset={reset}
      />
    );
  }

  return (
    <div className="mx-auto max-w-xl">
      {/* Step indicator */}
      <div className="mb-8 flex items-center gap-3" aria-label={`step ${step} of 3`}>
        {[1, 2, 3].map((s) => (
          <div key={s} className="flex flex-1 items-center gap-3">
            <span
              className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-sm font-bold transition ${
                s <= step ? "bg-forest-700 text-cream-50" : "bg-forest-100 text-forest-600"
              }`}
            >
              {fmt(s)}
            </span>
            {s < 3 && (
              <span
                className={`h-1 flex-1 rounded-full ${s < step ? "bg-forest-600" : "bg-forest-100"}`}
              />
            )}
          </div>
        ))}
      </div>

      <div className="rounded-4xl border border-forest-100 bg-white p-7 shadow-sm sm:p-9">
        {step === 1 && (
          <fieldset>
            <legend className="text-lg font-bold text-forest-800">
              {t.calculator.fields.gender}
            </legend>
            <div className="mt-5 grid grid-cols-2 gap-3">
              {(["male", "female"] as Gender[]).map((g) => (
                <button
                  key={g}
                  type="button"
                  onClick={() => setForm((f) => ({ ...f, gender: g }))}
                  className={`rounded-2xl border-2 px-4 py-4 text-sm font-bold transition ${
                    form.gender === g
                      ? "border-forest-600 bg-forest-50 text-forest-800"
                      : "border-forest-100 text-ink/60 hover:border-forest-300"
                  }`}
                >
                  {g === "male" ? t.calculator.fields.male : t.calculator.fields.female}
                </button>
              ))}
            </div>
          </fieldset>
        )}

        {step === 2 && (
          <fieldset>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
              <Field
                label={t.calculator.fields.age}
                unit={t.calculator.fields.ageUnit}
                value={form.age}
                onChange={(v) => setForm((f) => ({ ...f, age: v }))}
                error={touched ? errors.age : null}
                min={10}
                max={120}
                placeholder="28"
              />
              <Field
                label={t.calculator.fields.height}
                unit={t.calculator.fields.heightUnit}
                value={form.height}
                onChange={(v) => setForm((f) => ({ ...f, height: v }))}
                error={touched ? errors.height : null}
                min={50}
                max={250}
                placeholder="175"
              />
              <Field
                label={t.calculator.fields.weight}
                unit={t.calculator.fields.weightUnit}
                value={form.weight}
                onChange={(v) => setForm((f) => ({ ...f, weight: v }))}
                error={touched ? errors.weight : null}
                min={20}
                max={300}
                placeholder="70"
              />
            </div>
          </fieldset>
        )}

        {step === 3 && (
          <fieldset className="space-y-6">
            <div>
              <p className="mb-3 text-sm font-bold text-forest-800">
                {t.calculator.fields.activity}
              </p>
              <div className="space-y-2">
                {ACTIVITY_LEVELS.map((level) => (
                  <label
                    key={level.id}
                    className={`flex cursor-pointer items-start gap-3 rounded-2xl border-2 p-4 transition ${
                      form.activityId === level.id
                        ? "border-forest-600 bg-forest-50"
                        : "border-forest-100 hover:border-forest-300"
                    }`}
                  >
                    <input
                      type="radio"
                      name="activity"
                      className="mt-1 accent-forest-700"
                      checked={form.activityId === level.id}
                      onChange={() => setForm((f) => ({ ...f, activityId: level.id }))}
                    />
                    <span>
                      <span className="block text-sm font-bold text-forest-800">
                        {level[locale].label}
                      </span>
                      <span className="mt-1 block text-xs leading-6 text-ink/65">
                        {level[locale].description}
                      </span>
                    </span>
                  </label>
                ))}
              </div>
            </div>
          </fieldset>
        )}

        {touched && stepError ? (
          <p role="alert" className="mt-5 rounded-xl bg-red-50 px-4 py-3 text-sm text-red-700">
            {stepError}
          </p>
        ) : null}

        {/* Navigation */}
        <div className="mt-8 flex items-center justify-between gap-3">
          {step > 1 ? (
            <button
              type="button"
              onClick={() => setStep((prev) => (prev - 1) as Step)}
              className="rounded-full border border-forest-200 px-6 py-3 text-sm font-bold text-forest-700 transition hover:bg-forest-50"
            >
              {t.calculator.back}
            </button>
          ) : (
            <span />
          )}
          {step < 3 ? (
            <button
              type="button"
              onClick={goNext}
              className="rounded-full bg-forest-700 px-8 py-3 text-sm font-bold text-cream-50 transition hover:bg-forest-600"
            >
              {t.calculator.next}
            </button>
          ) : (
            <button
              type="button"
              onClick={submit}
              className="rounded-full bg-amber-accent px-8 py-3 text-sm font-bold text-forest-950 transition hover:brightness-110"
            >
              {t.calculator.calculate}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

function Field({
  label,
  unit,
  value,
  onChange,
  error,
  min,
  max,
  placeholder,
}: {
  label: string;
  unit: string;
  value: string;
  onChange: (value: string) => void;
  error: string | null;
  min: number;
  max: number;
  placeholder?: string;
}) {
  return (
    <div>
      <label className="mb-2 block text-sm font-bold text-forest-800">
        {label} <span className="font-normal text-ink/50">({unit})</span>
      </label>
      <input
        type="number"
        inputMode="numeric"
        min={min}
        max={max}
        value={value}
        placeholder={placeholder}
        onChange={(e) => onChange(e.target.value)}
        className={`w-full rounded-2xl border-2 bg-white px-4 py-3 text-base outline-none transition focus:border-forest-600 ${
          error ? "border-red-300" : "border-forest-100"
        }`}
      />
      {error ? <p className="mt-2 text-xs text-red-600">{error}</p> : null}
    </div>
  );
}
