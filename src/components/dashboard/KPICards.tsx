import { Users, Target, Flame, IndianRupee, Gauge, TrendingUp, ArrowUpRight } from "lucide-react";
import { useNavigate } from "react-router-dom";
import type { Customer } from "../../types";
import { formatINR } from "../../utils/format";
import { Card } from "../common/Card";
import { motion } from "framer-motion";

export function KPICards({ customers }: { customers: Customer[] }) {
  const navigate = useNavigate();
  const total = customers.length;
  const qualified = customers.filter((c) => c.lri >= 65).length;
  const highIntent = customers.filter((c) => c.intentScore >= 80).length;
  const expectedValue = customers.reduce((s, c) => s + c.recommendedAmount * (c.expectedAcceptance / 100), 0);
  const avgLRI = Math.round(customers.reduce((s, c) => s + c.lri, 0) / total);
  const avgConversion = Math.round(customers.reduce((s, c) => s + c.expectedAcceptance, 0) / total);

  const kpis = [
    { label: "Total Customers", value: total.toString(), icon: Users, tone: "text-blue-600 bg-blue-50", delta: "+3 this week", to: "/opportunity-hub" },
    { label: "Qualified Leads", value: qualified.toString(), icon: Target, tone: "text-teal-600 bg-teal-50", delta: `${Math.round((qualified / total) * 100)}% of portfolio`, to: "/opportunity-hub?focus=qualified" },
    { label: "High Intent Customers", value: highIntent.toString(), icon: Flame, tone: "text-red-600 bg-red-50", delta: "Prioritise outreach", to: "/next-best-action" },
    { label: "Expected Loan Value", value: formatINR(expectedValue, true), icon: IndianRupee, tone: "text-emerald-600 bg-emerald-50", delta: "Weighted pipeline", to: "/analytics" },
    { label: "Avg. Lending Readiness Index", value: avgLRI.toString(), icon: Gauge, tone: "text-violet-600 bg-violet-50", delta: "Out of 100", to: "/opportunity-hub?focus=qualified" },
    { label: "Expected Conversion Rate", value: `${avgConversion}%`, icon: TrendingUp, tone: "text-amber-600 bg-amber-50", delta: "vs. 68% last quarter", to: "/analytics" },
  ];

  return (
    <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
      {kpis.map((k, i) => {
        const Icon = k.icon;
        return (
          <motion.div key={k.label} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3, delay: i * 0.05 }}>
            <Card
              padded={false}
              className="group p-4 cursor-pointer"
              hover
              role="button"
              tabIndex={0}
              onClick={() => navigate(k.to)}
              onKeyDown={(event) => { if (event.key === "Enter" || event.key === " ") { event.preventDefault(); navigate(k.to); } }}
            >
              <div className="flex items-start justify-between">
                <div className={`w-9 h-9 rounded-lg flex items-center justify-center mb-3 ${k.tone}`}>
                  <Icon size={16} />
                </div>
                <ArrowUpRight size={15} className="text-slate-300 transition group-hover:text-blue-500" />
              </div>
              <p className="text-2xl font-bold text-slate-900 tabular-nums leading-tight">{k.value}</p>
              <p className="text-xs text-slate-500 mt-1">{k.label}</p>
              <p className="text-[11px] text-slate-400 mt-1.5">{k.delta}</p>
            </Card>
          </motion.div>
        );
      })}
    </div>
  );
}
