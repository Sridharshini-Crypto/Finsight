import { useMemo } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import {
  CartesianGrid,
  Cell,
  Line,
  LineChart,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import {
  ArrowRight,
  Building2,
  IndianRupee,
  ShieldAlert,
  TrendingUp,
  Users,
  X,
} from "lucide-react";
import { customers } from "../../data/customers";
import type { BranchPerformance } from "../../types";
import { formatINR, initials } from "../../utils/format";
import { Badge } from "../common/Badge";
import { priorityTone } from "../../utils/badgeTone";

const PRODUCT_COLORS: Record<string, string> = {
  "Home Loan": "#2563EB", "Auto Loan": "#F59E0B", "Personal Loan": "#7C3AED",
  "Business Loan": "#0F766E", "Education Loan": "#DB2777", "Gold Loan": "#CA8A04", "Loan Against Property": "#EF4444",
};

export function BranchDetailDrawer({
  branch,
  liveLri,
  onClose,
}: {
  branch: BranchPerformance | null;
  liveLri: Record<string, number>;
  onClose: () => void;
}) {
  const navigate = useNavigate();

  const detail = useMemo(() => {
    if (!branch) return null;
    const branchCustomers = customers.filter((customer) => customer.branch === branch.branch);
    const pipeline = branchCustomers.reduce((sum, customer) => sum + customer.recommendedAmount, 0);
    const avgLri = Math.round(
      branchCustomers.reduce((sum, customer) => sum + (liveLri[customer.id] ?? customer.lri), 0) / Math.max(branchCustomers.length, 1),
    );

    const loanMix: Record<string, number> = {};
    branchCustomers.forEach((customer) => { loanMix[customer.recommendedProduct] = (loanMix[customer.recommendedProduct] ?? 0) + 1; });
    const loanMixData = Object.entries(loanMix).map(([name, value]) => ({ name, value }));

    const risk = {
      low: branchCustomers.filter((customer) => customer.riskCategory === "Low Risk").length,
      moderate: branchCustomers.filter((customer) => customer.riskCategory === "Moderate Risk").length,
      elevated: branchCustomers.filter((customer) => customer.riskCategory === "Elevated Risk").length,
    };

    const rmScores: Record<string, number> = {};
    branchCustomers.forEach((customer) => { rmScores[customer.relationshipManager] = (rmScores[customer.relationshipManager] ?? 0) + (customer.priority === 1 ? 2 : 1); });
    const leaderboard = Object.entries(rmScores).sort((a, b) => b[1] - a[1]).map(([name, score]) => ({ name, score }));

    const topOpportunities = [...branchCustomers]
      .sort((a, b) => b.recommendedAmount * b.expectedAcceptance - a.recommendedAmount * a.expectedAcceptance)
      .slice(0, 5);

    const base = branch.revenue / 100000 / 6;
    const monthly = ["Feb", "Mar", "Apr", "May", "Jun", "Jul"].map((month, index) => ({
      month,
      value: Number((base * (0.78 + index * 0.07)).toFixed(1)),
    }));
    const growth = Math.round(((monthly[monthly.length - 1].value - monthly[0].value) / Math.max(monthly[0].value, 0.1)) * 100);

    return { branchCustomers, pipeline, avgLri, loanMixData, risk, leaderboard, topOpportunities, monthly, growth };
  }, [branch, liveLri]);

  return (
    <AnimatePresence>
      {branch && detail && (
        <>
          <motion.button
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 z-[75] bg-slate-900/40 backdrop-blur-sm"
            aria-label="Close branch dashboard"
          />
          <motion.aside
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 30, stiffness: 260 }}
            className="fixed right-0 top-0 z-[76] flex h-full w-full max-w-xl flex-col overflow-y-auto bg-slate-50 shadow-2xl"
            role="dialog"
            aria-modal="true"
            aria-label={`${branch.branch} dashboard`}
          >
            <div className="sticky top-0 z-10 flex items-center gap-3 border-b border-slate-200 bg-white px-5 py-4">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                <Building2 size={19} />
              </span>
              <div className="flex-1 min-w-0">
                <p className="text-[11px] font-semibold uppercase tracking-wide text-blue-600">Branch Dashboard</p>
                <h2 className="truncate text-lg font-bold text-slate-900">{branch.branch}</h2>
                <p className="text-xs text-slate-500">{branch.city}</p>
              </div>
              <button onClick={onClose} className="flex h-8 w-8 items-center justify-center rounded-lg text-slate-400 transition hover:bg-slate-100 hover:text-slate-600" aria-label="Close">
                <X size={17} />
              </button>
            </div>

            <div className="space-y-4 p-5">
              <div className="grid grid-cols-2 gap-3">
                <MetricTile icon={IndianRupee} label="Revenue Pipeline" value={formatINR(detail.pipeline, true)} tone="text-emerald-600 bg-emerald-50" />
                <MetricTile icon={Users} label="Customers" value={detail.branchCustomers.length.toString()} tone="text-blue-600 bg-blue-50" />
                <MetricTile icon={TrendingUp} label="Conversion Rate" value={`${branch.conversionRate}%`} tone="text-teal-600 bg-teal-50" />
                <MetricTile icon={TrendingUp} label="6-mo Growth" value={`${detail.growth >= 0 ? "+" : ""}${detail.growth}%`} tone="text-violet-600 bg-violet-50" />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <Panel title="Top RM">
                  <p className="text-sm font-bold text-slate-900">{branch.topRM}</p>
                  <button
                    onClick={() => { onClose(); navigate(`/next-best-action?rm=${encodeURIComponent(branch.topRM)}`); }}
                    className="mt-1 inline-flex items-center gap-1 text-xs font-semibold text-blue-600 hover:underline"
                  >
                    View queue <ArrowRight size={12} />
                  </button>
                </Panel>
                <Panel title="Avg. Lending Readiness">
                  <p className="text-sm font-bold text-slate-900">{detail.avgLri}/100</p>
                  <p className="mt-1 text-xs text-slate-500">{branch.leads} leads · {branch.conversions} converted</p>
                </Panel>
              </div>

              <Panel title="Loan Mix">
                <div className="flex items-center gap-3">
                  <div className="h-32 w-32 shrink-0">
                    <ResponsiveContainer width="100%" height="100%">
                      <PieChart>
                        <Pie data={detail.loanMixData} dataKey="value" nameKey="name" innerRadius={34} outerRadius={56} paddingAngle={2}>
                          {detail.loanMixData.map((d) => <Cell key={d.name} fill={PRODUCT_COLORS[d.name] ?? "#94A3B8"} />)}
                        </Pie>
                        <Tooltip contentStyle={{ borderRadius: 12, border: "1px solid #E5E7EB", fontSize: 12 }} />
                      </PieChart>
                    </ResponsiveContainer>
                  </div>
                  <div className="grid flex-1 grid-cols-1 gap-1">
                    {detail.loanMixData.map((d) => (
                      <button
                        key={d.name}
                        onClick={() => { onClose(); navigate(`/opportunity-hub?product=${encodeURIComponent(d.name)}`); }}
                        className="flex items-center gap-1.5 rounded px-1 py-0.5 text-left text-xs text-slate-500 transition hover:bg-slate-50 hover:text-blue-600"
                      >
                        <span className="h-2 w-2 shrink-0 rounded-full" style={{ background: PRODUCT_COLORS[d.name] ?? "#94A3B8" }} />
                        {d.name} ({d.value})
                      </button>
                    ))}
                  </div>
                </div>
              </Panel>

              <div className="grid grid-cols-2 gap-3">
                <Panel title="Risk Distribution">
                  <div className="space-y-1.5">
                    <RiskRow label="Low" value={detail.risk.low} tone="bg-emerald-500" total={detail.branchCustomers.length} />
                    <RiskRow label="Moderate" value={detail.risk.moderate} tone="bg-amber-500" total={detail.branchCustomers.length} />
                    <RiskRow label="Elevated" value={detail.risk.elevated} tone="bg-red-500" total={detail.branchCustomers.length} />
                  </div>
                </Panel>
                <Panel title="Monthly Trend (₹L)">
                  <div className="h-24">
                    <ResponsiveContainer width="100%" height="100%">
                      <LineChart data={detail.monthly} margin={{ left: -28, right: 4, top: 4, bottom: 0 }}>
                        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#F1F5F9" />
                        <XAxis dataKey="month" tick={{ fontSize: 9, fill: "#94A3B8" }} tickLine={false} axisLine={false} />
                        <YAxis tick={{ fontSize: 9, fill: "#94A3B8" }} tickLine={false} axisLine={false} />
                        <Tooltip contentStyle={{ borderRadius: 12, border: "1px solid #E5E7EB", fontSize: 12 }} />
                        <Line type="monotone" dataKey="value" stroke="#2563EB" strokeWidth={2} dot={{ r: 2.5, fill: "#2563EB" }} />
                      </LineChart>
                    </ResponsiveContainer>
                  </div>
                </Panel>
              </div>

              <Panel title="RM Leaderboard">
                <div className="space-y-1.5">
                  {detail.leaderboard.map((rm, index) => (
                    <div key={rm.name} className="flex items-center gap-2.5">
                      <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-slate-100 text-[11px] font-bold text-slate-500">{index + 1}</span>
                      <span className="flex-1 truncate text-sm text-slate-700">{rm.name}</span>
                      <div className="h-2 w-24 overflow-hidden rounded-full bg-slate-100">
                        <div className="h-full rounded-full bg-gradient-to-r from-blue-600 to-teal-500" style={{ width: `${(rm.score / detail.leaderboard[0].score) * 100}%` }} />
                      </div>
                    </div>
                  ))}
                </div>
              </Panel>

              <Panel title="Top Opportunities" icon={ShieldAlert}>
                <div className="space-y-1.5">
                  {detail.topOpportunities.map((customer) => (
                    <button
                      key={customer.id}
                      onClick={() => { onClose(); navigate(`/customer-360?id=${customer.id}`); }}
                      className="flex w-full items-center gap-3 rounded-lg p-2 text-left transition hover:bg-slate-50"
                    >
                      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-[10px] font-semibold text-white" style={{ background: customer.avatarColor }}>
                        {initials(customer.name)}
                      </span>
                      <div className="min-w-0 flex-1">
                        <p className="truncate text-sm font-medium text-slate-800">{customer.name}</p>
                        <p className="text-xs text-slate-400">{customer.recommendedProduct}</p>
                      </div>
                      <Badge tone={priorityTone(customer.priority)}>P{customer.priority}</Badge>
                      <span className="ml-1 shrink-0 text-sm font-bold text-slate-900 tabular-nums">{formatINR(customer.recommendedAmount, true)}</span>
                    </button>
                  ))}
                </div>
              </Panel>
            </div>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}

function MetricTile({ icon: Icon, label, value, tone }: { icon: typeof Users; label: string; value: string; tone: string }) {
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-3.5">
      <span className={`flex h-8 w-8 items-center justify-center rounded-lg ${tone}`}><Icon size={15} /></span>
      <p className="mt-2 text-lg font-bold text-slate-900 tabular-nums">{value}</p>
      <p className="text-[11px] text-slate-500">{label}</p>
    </div>
  );
}

function Panel({ title, icon: Icon, children }: { title: string; icon?: typeof Users; children: React.ReactNode }) {
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-4">
      <p className="mb-2.5 flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-slate-400">
        {Icon && <Icon size={13} />}{title}
      </p>
      {children}
    </div>
  );
}

function RiskRow({ label, value, tone, total }: { label: string; value: number; tone: string; total: number }) {
  return (
    <div className="flex items-center gap-2 text-xs">
      <span className="w-16 text-slate-500">{label}</span>
      <div className="h-2 flex-1 overflow-hidden rounded-full bg-slate-100">
        <div className={`h-full rounded-full ${tone}`} style={{ width: `${(value / Math.max(total, 1)) * 100}%` }} />
      </div>
      <span className="w-5 text-right font-semibold text-slate-700 tabular-nums">{value}</span>
    </div>
  );
}
