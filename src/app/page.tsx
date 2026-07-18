import { TaxCalculatorForm } from "@/components/tax-calculator/TaxCalculatorForm";

export default function HomePage() {
    return (
        <main className="flex flex-col items-center justify-center min-h-screen py-2 bg-gray-100">
          <div className="w-full max-w-4xl p-4">
            <header className="mb-8">
              <p className="mb-3 text-sm font-semibold uppercase tracking-wider text-zinc-500">
                Solomon Islands Tax Calculator
              </p>

              <h1 className="text-4xl font-bold tracking-tight text-zinc-950 sm:text-5xl">
                Enter your income to calculate the tax.
              </h1>

              <p className="text-sm text-center text-gray-500">
                This calculator is based on the tax rates and brackets provided by the Solomon Islands government. Please note that this is a simplified calculator and may not account for all deductions or exemptions.
              </p>
            </header>

            <TaxCalculatorForm />
          </div>
        </main>
    );
} 