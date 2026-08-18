import { useNavigate } from "react-router-dom";
import { Phone, Send, FileSearch, ChevronRight } from "lucide-react";
import type { Customer } from "../../types";
import { Card, CardHeader } from "../common/Card";
import { Badge } from "../common/Badge";
import { priorityTone } from "../../utils/badgeTone";
import { formatINR, initials } from "../../utils/format";

const ACTION_META = {
  Call: { icon: Phone, label: "Call before" },
  "Send Offer": { icon: Send, label: "Send auto offer" },
  "Manual Review": { icon: FileSearch, label: "Requires manual review" },
} as const;

export function WorkQueue({ customers }: { customers: Customer[] }) {
  const navigate = useNavigate();
  const queue = [...customers].sort((a, b) => a.priority - b.priority || b.lri - a.lri).slice(0, 6);

  return (
    <Card>
      <CardHeader title="Today's Work Queue" subtitle="Prioritised actions, not just analytics" />
      <div className="space-y-2.5">
        {queue.map((c) => {
          const meta = ACTION_META[c.actionType];
          const Icon = meta.icon;
          return (
            <button
              key={c.id}
              onClick={() => navigate(`/customer-360?id=${c.id}`)}
              className="w-full flex items-center gap-3.5 p-3.5 rounded-xl border border-slate-100 hover:border-blue-200 hover:bg-blue-50/30 transition text-left group"
            >
              <span
                className="w-10 h-10 rounded-full flex items-center justify-center text-xs font-semibold text-white shrink-0"
                style={{ background: c.avatarColor }}
              >
                {initials(c.name)}
              </span>

              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2">
                  <p className="text-sm font-semibold text-slate-800 truncate">{c.name}</p>
                  <Badge tone={priorityTone(c.priority)}>Priority {c.priority}</Badge>
                </div>
                <div className="flex items-center gap-1.5 text-xs text-slate-500 mt-0.5">
                  <Icon size={12} />
                  {c.actionType === "Call" ? `${meta.label} 4 PM · ` : c.actionType === "Send Offer" ? "" : ""}
                  Offer {formatINR(c.recommendedAmount, true)} {c.recommendedProduct}
                </div>
              </div>

              <div className="text-right shrink-0">
                <p className="text-sm font-bold text-emerald-600 tabular-nums">{c.expectedAcceptance}%</p>
                <p className="text-[11px] text-slate-400">acceptance</p>
              </div>
              <ChevronRight size={16} className="text-slate-300 group-hover:text-blue-500 transition shrink-0" />
            </button>
          );
        })}
      </div>
    </Card>
  );
}
