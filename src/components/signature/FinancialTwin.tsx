import { Card, CardHeader } from "../common/Card";
import type { FinancialTwin as FinancialTwinType } from "../../types";
import { formatINR } from "../../utils/format";
import { AreaChart, Area, XAxis, Tooltip, ResponsiveContainer, CartesianGrid } from "recharts";
import { Wallet, TrendingUp, PiggyBank, Building2, Landmark, ArrowDownUp, Activity, Gem } from "lucide-react";

const stats = [
  { key: "income", label: "Income", icon: Wallet, color: "text-blue-600 bg-blue-50" },
  { key: "expenses", label: "Expenses", icon: ArrowDownUp, color: "text-amber-600 bg-amber-50" },
  { key: "savings", label: "Savings", icon: PiggyBank, color: "text-teal-600 bg-teal-50" },
  { key: "assets", label: "Assets", icon: Building2, color: "text-violet-600 bg-violet-50" },
  { key: "liabilities", label: "Liabilities", icon: Landmark, color: "text-red-600 bg-red-50" },
  { key: "disposableIncome", label: "Disposable Income", icon: TrendingUp, color: "text-emerald-600 bg-emerald-50" },
  { key: "cashFlow", label: "Cash Flow", icon: Activity, color: "text-blue-600 bg-blue-50" },
  { key: "netWorth", label: "Net Worth", icon: Gem, color: "text-pink-600 bg-pink-50" },
] as const;

export function FinancialTwinCard({ twin }: { twin: FinancialTwinType }) {
  return (
    <Card>
      <CardHeader title="Financial Twin" subtitle="A live digital replica of the customer's financial position" />

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-6">
        {stats.map((s) => {
          const Icon = s.icon;
          return (
            <div key={s.key} className="rounded-xl border border-slate-100 p-3.5">
              <div className={`w-8 h-8 rounded-lg flex items-center justify-center mb-2.5 ${s.color}`}>
                <Icon size={15} />
              </div>
              <p className="text-[11px] text-slate-500">{s.label}</p>
              <p className="text-sm font-bold text-slate-900 tabular-nums mt-0.5">{formatINR(twin[s.key], true)}</p>
            </div>
          );
        })}
      </div>

      <p className="text-xs font-semibold text-slate-500 uppercase tracking-wide mb-2">6-Month Cash Flow Trend</p>
      <div className="h-48">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={twin.monthlyTrend} margin={{ top: 5, right: 10, left: -18, bottom: 0 }}>
            <defs>
              <linearGradient id="incomeGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#2563EB" stopOpacity={0.35} />
                <stop offset="100%" stopColor="#2563EB" stopOpacity={0.02} />
              </linearGradient>
              <linearGradient id="savingsGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#14B8A6" stopOpacity={0.35} />
                <stop offset="100%" stopColor="#14B8A6" stopOpacity={0.02} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#F1F5F9" />
            <XAxis dataKey="month" tickLine={false} axisLine={false} tick={{ fontSize: 12, fill: "#94A3B8" }} />
            <Tooltip
              formatter={(value: any) => formatINR(value)}
              contentStyle={{ borderRadius: 12, border: "1px solid #E5E7EB", fontSize: 12 }}
            />
            <Area type="monotone" dataKey="income" stroke="#2563EB" strokeWidth={2} fill="url(#incomeGrad)" name="Income" />
            <Area type="monotone" dataKey="savings" stroke="#14B8A6" strokeWidth={2} fill="url(#savingsGrad)" name="Savings" />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </Card>
  );
}
