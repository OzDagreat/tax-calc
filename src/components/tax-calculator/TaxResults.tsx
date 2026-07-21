import type { IncomeResult } from "@/types/tax";

type TaxResultsProps = {
    results: IncomeResult;
};

function formatCurrency(amount: number): string {
    return amount.toLocaleString("en-SB", {
        style: "currency",
        currency: "SBD",
        minimumFractionDigits: 2,
    });
}

export function TaxResults({ results }: TaxResultsProps) {
    return (
        <section className="mt-4 p-4 bg-gray-100 border border-zinc-300 rounded">
            <h3 className="text-lg font-semibold text-zinc-600">Income Summary</h3>

        <div className="mt-2 space-y-4">
                <div className="flex justify-between">
                    <p className="text-sm text-zinc-600">Income Entered:</p>

                    <p className="text-sm font-semibold text-zinc-600">
                        {formatCurrency(results.income)}
                    </p>
                </div>
                <div>
                    <p className="text-sm text-zinc-600">Income Frequency:</p>

                    <p className="text-sm font-semibold text-zinc-600">
                        {results.frequency}
                    </p>
                </div>
            </div>


            <div className="mt-4 p-4 bg-gray-200 border border-zinc-300 rounded">
                <p className="text-sm text-zinc-600">Your annual income is:</p>

                <p className="text-lg font-bold text-zinc-600">
                    {formatCurrency(results.annualIncome)}
                </p>
            </div>
        </section>
    );
}
