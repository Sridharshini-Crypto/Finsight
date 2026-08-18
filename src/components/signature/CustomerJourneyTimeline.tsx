import { motion } from "framer-motion";
import type { TimelineEvent } from "../../types";
import { Card, CardHeader } from "../common/Card";
import { formatDate } from "../../utils/format";
import {
  Banknote, PiggyBank, HardHat, Home, Sofa, Calculator, Sparkles, Car, Briefcase, GraduationCap,
} from "lucide-react";

const ICONS: Record<TimelineEvent["icon"], any> = {
  salary: Banknote,
  savings: PiggyBank,
  builder: HardHat,
  property: Home,
  furniture: Sofa,
  emi: Calculator,
  opportunity: Sparkles,
  vehicle: Car,
  business: Briefcase,
  education: GraduationCap,
};

export function CustomerJourneyTimeline({ events }: { events: TimelineEvent[] }) {
  return (
    <Card>
      <CardHeader title="Customer Journey Timeline" subtitle="The financial story behind this opportunity" />
      <div className="relative pl-2">
        <div className="absolute left-[23px] top-2 bottom-2 w-px bg-gradient-to-b from-blue-200 via-teal-200 to-slate-100" />
        <div className="space-y-6">
          {events.map((evt, i) => {
            const Icon = ICONS[evt.icon] ?? Sparkles;
            const isLast = i === events.length - 1;
            return (
              <motion.div
                key={evt.id}
                className="relative flex gap-4"
                initial={{ opacity: 0, x: -8 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.35, delay: i * 0.06 }}
              >
                <div
                  className={`relative z-10 w-11 h-11 rounded-full flex items-center justify-center shrink-0 ${
                    isLast ? "bg-gradient-to-br from-blue-600 to-teal-600 text-white" : "bg-white border-2 border-slate-200 text-slate-500"
                  }`}
                >
                  <Icon size={18} />
                </div>
                <div className={`flex-1 pb-1 ${isLast ? "" : ""}`}>
                  <div className="flex items-center justify-between">
                    <p className={`text-sm font-semibold ${isLast ? "text-blue-700" : "text-slate-800"}`}>{evt.label}</p>
                    <span className="text-xs text-slate-400 tabular-nums">{formatDate(evt.date)}</span>
                  </div>
                  <p className="text-sm text-slate-500 mt-0.5">{evt.description}</p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </Card>
  );
}
