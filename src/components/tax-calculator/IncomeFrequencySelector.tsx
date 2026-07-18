import  type { PayFrequency } from "@/types/tax";

type IncomeFrequencySelectorProps = {
    value: PayFrequency;
    onChange: (value: PayFrequency) => void;
};

const frequencies: {
    label: string;
    value: PayFrequency;
}[] = [
    { 
        label: "Weekly",
        value: "weekly" },
    { 
        label: "Fortnightly",
        value: "fortnightly" },
    { 
        label: "Monthly",
        value: "monthly" },
    { 
        label: "Quarterly",
        value: "quarterly" },
    { 
        label: "Annually",
        value: "annually", },
];

export function IncomeFrequencySelector({ 
    value, 
    onChange
}: IncomeFrequencySelectorProps) {
    return (
        <div>
            <p className="mb-2 text-sm font-medium text-gray-700">
                Income Frequency
            </p>

            <div className="flex flex-wrap gap-2">
                {frequencies.map((frequency) => {
                    const isSelected = value === frequency.value;

                    return (
                        <button
                            key={frequency.value}
                            type="button"
                            onClick={() => onChange(frequency.value)}
                            className={`px-4 py-2 rounded-md border ${
                                isSelected
                                    ? "bg-blue-600 text-white border-blue-600"
                                    : "bg-white text-gray-700 border-gray-300 hover:bg-gray-100"
                            }`}
                        >
                            {frequency.label}
                        </button>
                    );
        })}
            </div>
        </div>
    );
}