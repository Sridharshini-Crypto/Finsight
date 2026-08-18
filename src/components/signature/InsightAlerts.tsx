import { useNavigate } from "react-router-dom";
import { Card, CardHeader } from "../common/Card";
import { ChevronRight, Home, TrendingDown, Star, Users } from "lucide-react";
import type { Customer } from "../../types";

export function InsightAlerts({ customers }: { customers: Customer[] }) {
  const navigate = useNavigate();
  const buyingWindow = customers.filter((c) => c.enteredBuyingWindow).length;
  const homeLoanOpps = customers.filter((c) => c.recommendedProduct === "Home Loan" && c.lri > 70).length;
  const declined = customers.filter((c) => c.capacityScore < 60).length;
  const highPriority = customers.filter((c) => c.priority === 1).length;

  const alerts = [
    { icon: Users, tone: "text-blue-600 bg-blue-50", text: `${buyingWindow} Customers Entered Buying Window`, to: "/opportunity-hub?focus=buying-window" },
    { icon: Home, tone: "text-teal-600 bg-teal-50", text: `${homeLoanOpps} Home Loan Opportunities Detected`, to: "/opportunity-hub?product=Home%20Loan" },
    { icon: TrendingDown, tone: "text-amber-600 bg-amber-50", text: `${declined} Repayment Capacity Declined`, to: "/underwriting" },
    { icon: Star, tone: "text-red-600 bg-red-50", text: `${highPriority} High Priority Leads Identified`, to: "/next-best-action" },
  ];

  return (
    <Card>
      <CardHeader title="Insight Alerts" subtitle="Real-time signals across your portfolio" />
      <div className="space-y-2.5">
        {alerts.map((a, i) => {
          const Icon = a.icon;
          return (
            <button
              key={i}
              onClick={() => navigate(a.to)}
              className="group flex w-full items-center gap-3 rounded-xl border border-slate-100 p-3 text-left transition hover:border-blue-200 hover:bg-blue-50/30"
            >
              <div className={`w-9 h-9 rounded-lg flex items-center justify-center shrink-0 ${a.tone}`}>
                <Icon size={16} />
              </div>
              <p className="flex-1 text-sm text-slate-700 font-medium">{a.text}</p>
              <ChevronRight size={15} className="shrink-0 text-slate-300 transition group-hover:text-blue-500" />
            </button>
          );
        })}
      </div>
    </Card>
  );
}
