"use client";

import { useI18n } from "@/lib/i18n";
import { CalculatorView } from "@/components/calculator/CalculatorView";

export default function CalculatorPage() {
  const { t } = useI18n();

  return (
    <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-16">
      <div className="mx-auto mb-10 max-w-xl text-center">
        <h1 className="text-3xl font-extrabold text-forest-800 sm:text-4xl">
          {t.calculator.title}
        </h1>
        <p className="mt-3 leading-7 text-ink/70">{t.calculator.subtitle}</p>
      </div>
      <CalculatorView />
    </div>
  );
}
