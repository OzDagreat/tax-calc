import type { PayFrequency } from "@/types/tax";

const periodsPerYear: Record<PayFrequency, number> = {
    weekly: 52,
    fortnightly: 26,
    monthly: 12,
    quarterly: 4,
    annually: 1,
};

export function calculateAnnualIncome(
    income: number,
    frequency: PayFrequency
): number {
    const periods = periodsPerYear[frequency];
    return income * periods;
}