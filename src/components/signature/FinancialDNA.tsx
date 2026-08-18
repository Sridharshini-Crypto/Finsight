import type { FinancialDNA as FinancialDNAType } from "../../types";
import { ProgressBar } from "../common/ProgressBar";
import { Card, CardHeader } from "../common/Card";
import { Dna } from "lucide-react";

const FIELD_CONFIG: { key: keyof FinancialDNAType; label: string; color: string }[] = [
  { key: "incomeStability", label: "Income Stability", color: "#2563EB" },
  { key: "savingsHabit", label: "Savings Habit", color: "#0F766E" },
  { key: "repaymentBehaviour", label: "Repayment Behaviour", color: "#14B8A6" },
  { key: "spendingDiscipline", label: "Spending Discipline", color: "#F59E0B" },
  { key: "financialHealth", label: "Financial Health", color: "#22C55E" },
  { key: "homeBuyingIntent", label: "Home Buying Intent", color: "#7C3AED" },
  { key: "loanReadiness", label: "Loan Readiness", color: "#DB2777" },
];

export function FinancialDNACard({ dna }: { dna: FinancialDNAType }) {
  return (
    <Card>
      <CardHeader title="Financial DNA" subtitle="Behavioural signature derived from 24 months of activity" action={<Dna size={18} className="text-teal-600" />} />
      <div className="space-y-4">
        {FIELD_CONFIG.map((f) => (
          <ProgressBar key={f.key} label={f.label} value={dna[f.key]} color={f.color} suffix="%" />
        ))}
      </div>
    </Card>
  );
}
