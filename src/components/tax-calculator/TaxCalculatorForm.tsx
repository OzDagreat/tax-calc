"use client";

import { FormEvent, useState } from "react";

import { IncomeFrequencySelector } from "@/components/tax-calculator/IncomeFrequencySelector";

import type { PayFrequency } from "@/types/tax";

import { calculateAnnualIncome } from "@/lib/tax-calculator";



export function TaxCalculatorForm() {

    const [annualIncome, setAnnualIncome] = useState<number | null>(null);

    const [income, setIncome] = useState("");
    const [frequency, setFrequency] = useState<PayFrequency>("annually");

    const [submitted, setSubmittedIncome] = useState<number | null>(null);
    const [submittedFrequency, setSubmittedFrequency] = useState<PayFrequency | null>(null);


    function handleSubmit(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();

        const incomeAmount = Number(income);

        if(!income || incomeAmount <= 0) {
            setSubmittedIncome(null);
            setSubmittedFrequency(null);
            setAnnualIncome(null);
            return;
        }

        setSubmittedIncome(incomeAmount);
        setSubmittedFrequency(frequency);
        setAnnualIncome(calculateAnnualIncome(incomeAmount, frequency));
    }

    return (
        <section className="w-full max-w-md mx-auto p-4 bg-white rounded shadow">
            <div className="mb-4">
                <h2 className="text-2xl font-bold text-zinc-600">Tax Calculator</h2>

                <p className="text-gray-600">Enter your income to calculate the tax.</p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                    <label
                        htmlFor="income" 
                        className="block text-sm font-medium text-gray-700">
                        Income</label>

                    <div className="flex mt-1 rounded-md shadow-sm">
                        <span className="inline-flex items-center px-3 rounded-l-md border border-r-0 border-gray-300 bg-gray-50 text-gray-500 text-sm">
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
                </div>

                <IncomeFrequencySelector
                    value={frequency}
                    onChange={(value) => setFrequency(value)}
                />

                <button
                    type="submit"
                    className="w-full py-2 px-4 bg-blue-600 text-white font-semibold rounded-md shadow hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
                >
                    Calculate Tax
                </button>
            </form>

            {annualIncome !== null && (
                <div className="mt-4 p-4 bg-gray-100 border border-gray-300 rounded">
                    <p className="text-sm text-zinc-600">Your annual income is:</p>
                    <p className="text-lg font-semibold text-zinc-600">
                        SBD{" "}
                        {annualIncome.toLocaleString("en-SB", {
                            minimumFractionDigits: 2,
                            maximumFractionDigits: 2,
                        })}
                    </p>
                </div>
            )}

            {submitted !== null && (
                <div className="mt-4 p-4 bg-green-100 border border-green-400 text-green-700 rounded">
                    <p className="text-sm text-zinc-600">Your submitted income: SBD</p>

                    <p className="text-lg font-semibold">
                        SBD{" "}
                        {submitted.toLocaleString("en-SB", {
                            minimumFractionDigits: 2,
                            maximumFractionDigits: 2,
                        })}
                    </p>

                    <p className="text-sm text-zinc-600">Income Frequency: {submittedFrequency}</p>
                </div>
            )}
        </section>
    );
}