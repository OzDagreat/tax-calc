"use client";

import { FormEvent, useState } from "react";

import { IncomeFrequencySelector } from "@/components/tax-calculator/IncomeFrequencySelector";
import { TaxResults } from "@/components/tax-calculator/TaxResults";
import { calculateAnnualIncome } from "@/lib/tax-calculator";
import type { IncomeResult, PayFrequency } from "@/types/tax";



export function TaxCalculatorForm() {

    const [annualIncome, setAnnualIncome] = useState<number | null>(null);

    const [income, setIncome] = useState("");
    const [frequency, setFrequency] = useState<PayFrequency>("annually");

    const [result, setResult] = useState<IncomeResult | null>(null);
    const [error, setError] = useState<string | null>(null);

    function handleSubmit(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();

        const incomeAmount = Number(income);

        if(!income || incomeAmount <= 0) {
            setError("Please enter a valid income amount greater than zero.");
            setError(null);
            return;
        }

        const annualIncome = calculateAnnualIncome(incomeAmount, frequency);

        setResult({
            income: incomeAmount,
            frequency: frequency,
            annualIncome: annualIncome,
        });

        setError("");
    }

    return (
<section className="w-full max-w-xl rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm sm:p-8">
      <div className="mb-6">
        <h2 className="text-2xl font-semibold text-zinc-900">
          Calculate your tax
        </h2>

        <p className="mt-2 text-sm leading-6 text-zinc-600">
          Enter your gross income and select how often you receive it.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-5">
        <div>
          <label
            htmlFor="income"
            className="mb-2 block text-sm font-medium text-zinc-800"
          >
            Gross income
          </label>

          <div className="flex overflow-hidden rounded-lg border border-zinc-300 focus-within:border-zinc-900">
            <span className="flex items-center border-r border-zinc-300 bg-zinc-50 px-4 text-sm font-medium text-zinc-600">
              SBD
            </span>

            <input
              id="income"
              name="income"
              type="number"
              min="0"
              step="0.01"
              value={income}
              onChange={(event) => setIncome(event.target.value)}
              placeholder="Enter your income"
              className="w-full px-4 py-3 text-zinc-900 outline-none placeholder:text-zinc-400"
            />
          </div>

          {error && (
            <p className="mt-2 text-sm text-red-600">
              {error}
            </p>
          )}
        </div>

        <IncomeFrequencySelector
          value={frequency}
          onChange={setFrequency}
        />

        <button
          type="submit"
          className="w-full rounded-lg bg-zinc-900 px-5 py-3 font-medium text-white transition hover:bg-zinc-700"
        >
          Calculate tax
        </button>
      </form>

      {result && <TaxResults results={result} />}
    </section>
    );
}