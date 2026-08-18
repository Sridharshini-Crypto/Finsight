import type { PersonaType } from "../../types";
import { Card, CardHeader } from "../common/Card";
import { Home, Car, Briefcase, GraduationCap, Gem, CheckCircle2 } from "lucide-react";
import { ScoreRing } from "../common/ProgressBar";

const PERSONA_META: Record<PersonaType, { icon: any; color: string; bg: string }> = {
  "Dream Home Buyer": { icon: Home, color: "#2563EB", bg: "bg-blue-50" },
  "Vehicle Upgrader": { icon: Car, color: "#F59E0B", bg: "bg-amber-50" },
  "Business Growth Seeker": { icon: Briefcase, color: "#0F766E", bg: "bg-teal-50" },
  "Education Planner": { icon: GraduationCap, color: "#7C3AED", bg: "bg-violet-50" },
  "Wealth Builder": { icon: Gem, color: "#DB2777", bg: "bg-pink-50" },
};

export function BorrowerPersonaCard({
  persona,
  confidence,
  characteristics,
  suggestedLoan,
  reasoning,
}: {
  persona: PersonaType;
  confidence: number;
  characteristics: string[];
  suggestedLoan: string;
  reasoning: string;
}) {
  const meta = PERSONA_META[persona];
  const Icon = meta.icon;

  return (
    <Card>
      <CardHeader title="Borrower Persona" subtitle="Behavioural classification from transaction patterns" />
      <div className="flex items-start gap-4 mb-5">
        <div className={`w-14 h-14 rounded-2xl flex items-center justify-center shrink-0 ${meta.bg}`}>
          <Icon size={26} style={{ color: meta.color }} />
        </div>
        <div className="flex-1">
          <p className="text-base font-bold text-slate-900">{persona}</p>
          <p className="text-sm text-slate-500 mt-0.5">Suggested Product: <span className="font-medium text-slate-700">{suggestedLoan}</span></p>
        </div>
        <ScoreRing value={confidence} size={56} stroke={5} color={meta.color} />
      </div>

      <p className="text-xs font-semibold text-slate-500 uppercase tracking-wide mb-2">Characteristics</p>
      <ul className="space-y-1.5 mb-4">
        {characteristics.map((c, i) => (
          <li key={i} className="flex items-start gap-2 text-sm text-slate-600">
            <CheckCircle2 size={15} className="text-teal-600 mt-0.5 shrink-0" />
            {c}
          </li>
        ))}
      </ul>

      <div className="rounded-xl bg-slate-50 border border-slate-100 p-3.5">
        <p className="text-xs font-semibold text-slate-500 uppercase tracking-wide mb-1">Reasoning</p>
        <p className="text-sm text-slate-600">{reasoning}</p>
      </div>
    </Card>
  );
}
