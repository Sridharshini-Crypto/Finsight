import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { customers, branchPerformance } from "../data/customers";
import { Card, CardHeader } from "../components/common/Card";
import { formatINR } from "../utils/format";
import { Trophy, Building2, TrendingUp, BadgeCheck, IndianRupee, Activity, Users, ArrowUpRight, ChevronRight } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import type { BranchPerformance } from "../types";
import { BranchDetailDrawer } from "../components/analytics/BranchDetailDrawer";
import { useBankingPlatform } from "../hooks/useBankingPlatform";
import { WORKFLOW_STAGES, type WorkflowStage } from "../state/BankingPlatformContext";
import {
  BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid,
  LineChart, Line, PieChart, Pie, Cell,
} from "recharts";

const PRODUCT_COLORS: Record<string, string> = {
  "Home Loan": "#2563EB", "Auto Loan": "#F59E0B", "Personal Loan": "#7C3AED",
  "Business Loan": "#0F766E", "Education Loan": "#DB2777", "Gold Loan": "#CA8A04", "Loan Against Property": "#EF4444",
};

const leadSources = [
  { source: "Digital Banking App", leads: 142, conversion: 34 },
  { source: "Branch Walk-in", leads: 98, conversion: 41 },
  { source: "RM Referral", leads: 76, conversion: 52 },
  { source: "Call Centre", leads: 64, conversion: 22 },
  { source: "Partner Ecosystem", leads: 45, conversion: 29 },
];

const monthlyTrends = [
  { month: "Feb", disbursed: 2.8 }, { month: "Mar", disbursed: 3.1 }, { month: "Apr", disbursed: 3.4 },
  { month: "May", disbursed: 3.6 }, { month: "Jun", disbursed: 3.9 }, { month: "Jul", disbursed: 4.3 },
];

export default function Analytics() {
  const navigate = useNavigate();
  const { workflows, actionStatuses, underwritingStatuses, lrsByCustomer } = useBankingPlatform();
  const [activeBranch, setActiveBranch] = useState<BranchPerformance | null>(null);
  const topBranch = [...branchPerformance].sort((a, b) => b.revenue - a.revenue)[0];
  const topConversionBranch = [...branchPerformance].sort((a, b) => b.conversionRate - a.conversionRate)[0];

  const rmCounts: Record<string, number> = {};
  customers.forEach((c) => { rmCounts[c.relationshipManager] = (rmCounts[c.relationshipManager] || 0) + (c.priority === 1 ? 2 : 1); });
  const topRM = Object.entries(rmCounts).sort((a, b) => b[1] - a[1])[0][0];

  const revenueByProduct: Record<string, number> = {};
  customers.forEach((c) => { revenueByProduct[c.recommendedProduct] = (revenueByProduct[c.recommendedProduct] || 0) + c.recommendedAmount * (c.expectedAcceptance / 100); });
  const revenueData = Object.entries(revenueByProduct).map(([name, value]) => ({ name, value: Math.round(value) }));

  const segmentConversion: Record<string, { total: number; converted: number }> = {};
  customers.forEach((c) => {
    segmentConversion[c.segment] ??= { total: 0, converted: 0 };
    segmentConversion[c.segment].total++;
    if (c.priority <= 2) segmentConversion[c.segment].converted++;
  });
  const segmentData = Object.entries(segmentConversion).map(([segment, v]) => ({ segment, rate: Math.round((v.converted / v.total) * 100) }));
  const pipelineValue = customers
    .filter((customer) => actionStatuses[customer.id] !== "Rejected")
    .reduce((sum, customer) => sum + customer.recommendedAmount, 0);
  const approvedApplications = Object.values(underwritingStatuses).filter((status) => status === "Approved").length;
  const activeApplications = Object.values(underwritingStatuses).filter((status) => status !== "Not Started").length;
  const approvalRate = Math.round((approvedApplications / Math.max(activeApplications, 1)) * 100);
  const highReadiness = customers.filter((customer) => (lrsByCustomer[customer.id] ?? customer.lri) >= 85).length;
  const expectedMonthlyRevenue = customers.reduce((sum, customer) => sum + customer.recommendedAmount * (customer.expectedAcceptance / 100) * 0.018, 0);
  const funnelStages: WorkflowStage[] = ["Opportunity Identified", "Offer Generated", "Customer Responded", "Underwriting", "Approval", "Disbursement"];
  const funnelData = funnelStages.map((stage) => {
    const targetIndex = WORKFLOW_STAGES.indexOf(stage);
    return {
      stage: stage.replace("Opportunity Identified", "Opportunity").replace("Customer Responded", "Responded"),
      customers: Object.values(workflows).filter((workflow) => WORKFLOW_STAGES.indexOf(workflow.currentStage) >= targetIndex).length,
    };
  });
  const branchRiskData = branchPerformance.slice(0, 6).map((branch) => {
    const branchCustomers = customers.filter((customer) => customer.branch === branch.branch);
    const risk = branchCustomers.reduce((sum, customer) => sum + (customer.riskCategory === "Elevated Risk" ? 3 : customer.riskCategory === "Moderate Risk" ? 2 : 1), 0) / Math.max(branchCustomers.length, 1);
    return {
      branch: branch.branch.replace(" Branch", ""),
      risk: Number(risk.toFixed(1)),
      opportunity: Math.round(branchCustomers.reduce((sum, customer) => sum + customer.recommendedAmount, 0) / 100000),
    };
  });

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900 tracking-tight">Analytics</h1>
        <p className="text-slate-500 text-sm mt-1">Executive-level performance insights across branches and products.</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <ExecCard icon={Building2} label="Top Performing Branch" value={topBranch.branch} sub={formatINR(topBranch.revenue, true) + " pipeline"} onClick={() => setActiveBranch(topBranch)} />
        <ExecCard icon={TrendingUp} label="Highest Conversion Branch" value={topConversionBranch.branch} sub={`${topConversionBranch.conversionRate}% conversion`} onClick={() => setActiveBranch(topConversionBranch)} />
        <ExecCard icon={Trophy} label="Best Relationship Manager" value={topRM} sub="Highest weighted lead score" onClick={() => navigate(`/next-best-action?rm=${encodeURIComponent(topRM)}`)} />
      </div>

      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        <PortfolioMetric icon={IndianRupee} label="Pipeline Value" value={formatINR(pipelineValue, true)} detail="Live connected opportunities" onClick={() => navigate("/opportunity-hub")} />
        <PortfolioMetric icon={BadgeCheck} label="Approval Rate" value={`${approvalRate}%`} detail={`${activeApplications} active credit files`} onClick={() => navigate("/underwriting")} />
        <PortfolioMetric icon={Users} label="High-readiness Customers" value={highReadiness.toString()} detail="LRS 85 and above" onClick={() => navigate("/opportunity-hub?focus=qualified")} />
        <PortfolioMetric icon={Activity} label="Expected Monthly Revenue" value={formatINR(expectedMonthlyRevenue, true)} detail="Probability-weighted forecast" onClick={() => navigate("/reports")} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader title="Revenue by Loan Product" subtitle="Expected weighted pipeline value · click to explore" />
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={revenueData}
                  dataKey="value"
                  nameKey="name"
                  innerRadius={55}
                  outerRadius={90}
                  paddingAngle={2}
                  className="cursor-pointer focus:outline-none"
                  onClick={(entry) => { if (entry?.name) navigate(`/opportunity-hub?product=${encodeURIComponent(entry.name as string)}`); }}
                >
                  {revenueData.map((d) => <Cell key={d.name} className="cursor-pointer" fill={PRODUCT_COLORS[d.name]} />)}
                </Pie>
                <Tooltip formatter={(value) => formatINR(Number(value), true)} contentStyle={{ borderRadius: 12, border: "1px solid #E5E7EB", fontSize: 12 }} />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </Card>

        <Card>
          <CardHeader title="Lead Source Performance" subtitle="Volume and conversion rate by acquisition channel" />
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={leadSources} layout="vertical" margin={{ left: 10, right: 20 }}>
                <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="#F1F5F9" />
                <XAxis type="number" tick={{ fontSize: 11, fill: "#94A3B8" }} tickLine={false} axisLine={false} />
                <YAxis type="category" dataKey="source" width={130} tick={{ fontSize: 11, fill: "#475569" }} tickLine={false} axisLine={false} />
                <Tooltip contentStyle={{ borderRadius: 12, border: "1px solid #E5E7EB", fontSize: 12 }} />
                <Bar dataKey="leads" fill="#2563EB" radius={[0, 6, 6, 0]} maxBarSize={18} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Card>

        <Card>
          <CardHeader title="Conversion by Customer Segment" subtitle="Share of leads reaching priority outreach" />
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={segmentData} margin={{ left: -20, right: 10, top: 5 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#F1F5F9" />
                <XAxis dataKey="segment" tick={{ fontSize: 11, fill: "#94A3B8" }} tickLine={false} axisLine={false} />
                <YAxis tick={{ fontSize: 12, fill: "#94A3B8" }} tickLine={false} axisLine={false} />
                <Tooltip formatter={(value) => `${Number(value)}%`} contentStyle={{ borderRadius: 12, border: "1px solid #E5E7EB", fontSize: 12 }} cursor={{ fill: "rgba(20,184,166,0.08)" }} />
                <Bar dataKey="rate" fill="#14B8A6" radius={[8, 8, 0, 0]} maxBarSize={48} className="cursor-pointer" onClick={(_entry, index) => { const segment = segmentData[index]?.segment; if (segment) navigate(`/opportunity-hub?segment=${encodeURIComponent(segment)}`); }} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Card>

        <Card>
          <CardHeader title="Monthly Lending Trends" subtitle="Disbursed value, ₹ crore" />
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={monthlyTrends} margin={{ left: -10, right: 20, top: 5 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#F1F5F9" />
                <XAxis dataKey="month" tick={{ fontSize: 12, fill: "#94A3B8" }} tickLine={false} axisLine={false} />
                <YAxis tick={{ fontSize: 12, fill: "#94A3B8" }} tickLine={false} axisLine={false} />
                <Tooltip formatter={(value) => `₹${Number(value)} Cr`} contentStyle={{ borderRadius: 12, border: "1px solid #E5E7EB", fontSize: 12 }} />
                <Line type="monotone" dataKey="disbursed" stroke="#2563EB" strokeWidth={2.5} dot={{ r: 3.5, fill: "#2563EB" }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </Card>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader title="Connected Conversion Funnel" subtitle="Live customer progression through the enterprise workflow" />
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={funnelData} margin={{ left: -20, right: 10, top: 5 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#F1F5F9" />
                <XAxis dataKey="stage" tick={{ fontSize: 10, fill: "#64748B" }} tickLine={false} axisLine={false} />
                <YAxis tick={{ fontSize: 11, fill: "#94A3B8" }} tickLine={false} axisLine={false} />
                <Tooltip contentStyle={{ borderRadius: 12, border: "1px solid #E5E7EB", fontSize: 12 }} cursor={{ fill: "rgba(37,99,235,0.06)" }} />
                <Bar dataKey="customers" fill="#2563EB" radius={[7, 7, 0, 0]} maxBarSize={45} className="cursor-pointer" onClick={() => navigate("/next-best-action")} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Card>

        <Card>
          <CardHeader title="Branch Risk & Opportunity Heatmap" subtitle="Credit risk index compared with opportunity value, ₹ lakh" />
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={branchRiskData} layout="vertical" margin={{ left: 20, right: 20 }}>
                <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="#F1F5F9" />
                <XAxis type="number" tick={{ fontSize: 10, fill: "#94A3B8" }} tickLine={false} axisLine={false} />
                <YAxis type="category" dataKey="branch" width={105} tick={{ fontSize: 10, fill: "#475569" }} tickLine={false} axisLine={false} />
                <Tooltip contentStyle={{ borderRadius: 12, border: "1px solid #E5E7EB", fontSize: 12 }} />
                <Bar dataKey="opportunity" name="Opportunity ₹L" fill="#14B8A6" radius={[0, 6, 6, 0]} maxBarSize={18} />
              </BarChart>
            </ResponsiveContainer>
          </div>
          <div className="mt-2 grid grid-cols-3 gap-2">
            {branchRiskData.slice(0, 3).map((branch) => (
              <button
                key={branch.branch}
                onClick={() => { const match = branchPerformance.find((item) => item.branch.replace(" Branch", "") === branch.branch); if (match) setActiveBranch(match); }}
                className={`rounded-lg p-2 text-center transition hover:brightness-95 ${branch.risk >= 2.2 ? "bg-red-50 text-red-700" : branch.risk >= 1.5 ? "bg-amber-50 text-amber-700" : "bg-emerald-50 text-emerald-700"}`}
              >
                <p className="text-[9px] uppercase tracking-wide opacity-70">{branch.branch}</p>
                <p className="mt-0.5 text-sm font-bold">Risk {branch.risk}</p>
              </button>
            ))}
          </div>
        </Card>
      </div>

      <Card padded={false}>
        <div className="p-6 pb-4">
          <CardHeader title="Branch Performance" subtitle="Full breakdown across all branches · click a row to open its dashboard" />
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-y border-slate-100 bg-slate-50/60 text-left text-xs text-slate-500 uppercase tracking-wide">
                <th className="px-6 py-3 font-medium">Branch</th>
                <th className="px-4 py-3 font-medium">City</th>
                <th className="px-4 py-3 font-medium">Leads</th>
                <th className="px-4 py-3 font-medium">Conversions</th>
                <th className="px-4 py-3 font-medium">Conversion Rate</th>
                <th className="px-4 py-3 font-medium">Revenue Pipeline</th>
                <th className="px-4 py-3 font-medium">Top RM</th>
              </tr>
            </thead>
            <tbody>
              {branchPerformance.map((b) => (
                <tr
                  key={b.branch}
                  onClick={() => setActiveBranch(b)}
                  className="group cursor-pointer border-b border-slate-50 last:border-0 hover:bg-blue-50/40"
                >
                  <td className="px-6 py-3 font-medium text-slate-800">
                    <span className="inline-flex items-center gap-1.5">{b.branch}<ChevronRight size={13} className="text-slate-300 transition group-hover:text-blue-500" /></span>
                  </td>
                  <td className="px-4 py-3 text-slate-600">{b.city}</td>
                  <td className="px-4 py-3 tabular-nums text-slate-700">{b.leads}</td>
                  <td className="px-4 py-3 tabular-nums text-slate-700">{b.conversions}</td>
                  <td className="px-4 py-3 tabular-nums text-slate-700">{b.conversionRate}%</td>
                  <td className="px-4 py-3 tabular-nums text-slate-700">{formatINR(b.revenue, true)}</td>
                  <td className="px-4 py-3 text-slate-600">{b.topRM}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

      <BranchDetailDrawer branch={activeBranch} liveLri={lrsByCustomer} onClose={() => setActiveBranch(null)} />
    </div>
  );
}

function ExecCard({ icon: Icon, label, value, sub, onClick }: { icon: LucideIcon; label: string; value: string; sub: string; onClick: () => void }) {
  return (
    <Card hover className="group cursor-pointer" role="button" tabIndex={0} onClick={onClick} onKeyDown={(event) => { if (event.key === "Enter" || event.key === " ") { event.preventDefault(); onClick(); } }}>
      <div className="flex items-start gap-4">
        <div className="w-11 h-11 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center shrink-0">
          <Icon size={20} />
        </div>
        <div className="min-w-0 flex-1">
          <p className="text-xs text-slate-400">{label}</p>
          <p className="text-base font-bold text-slate-900 mt-0.5 truncate">{value}</p>
          <p className="text-xs text-slate-500 mt-0.5">{sub}</p>
        </div>
        <ArrowUpRight size={16} className="text-slate-300 transition group-hover:text-blue-500" />
      </div>
    </Card>
  );
}

function PortfolioMetric({ icon: Icon, label, value, detail, onClick }: { icon: LucideIcon; label: string; value: string; detail: string; onClick: () => void }) {
  return (
    <Card hover className="group cursor-pointer" role="button" tabIndex={0} onClick={onClick} onKeyDown={(event) => { if (event.key === "Enter" || event.key === " ") { event.preventDefault(); onClick(); } }}>
      <div className="flex items-start gap-3">
        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-slate-50 text-blue-600"><Icon size={16} /></span>
        <div className="min-w-0 flex-1">
          <p className="text-[11px] text-slate-400">{label}</p>
          <p className="mt-1 truncate text-lg font-bold text-slate-900">{value}</p>
          <p className="mt-0.5 text-[10px] text-slate-500">{detail}</p>
        </div>
        <ArrowUpRight size={15} className="text-slate-300 transition group-hover:text-blue-500" />
      </div>
    </Card>
  );
}
