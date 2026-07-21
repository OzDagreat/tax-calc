export type PayFrequency = "weekly" | "fortnightly" | "monthly" | "quarterly" | "annually";

export type IncomeResult = {
    income: number;
    frequency: PayFrequency;
    annualIncome: number;
};

