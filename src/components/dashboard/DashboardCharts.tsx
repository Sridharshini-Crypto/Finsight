import {
  BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid,
  PieChart, Pie, Cell, LineChart, Line,
} from "recharts";
import { Card, CardHeader } from "../common/Card";
import type { Customer } from "../../types";
import { formatINR, initials } from "../../utils/format";
import { useNavigate } from "react-router-dom";

const PRODUCT_COLORS: Record<string, string> = {
  "Home Loan": "#2563EB",
  "Auto Loan": "#F59E0B",
  "Personal Loan": "#7C3AED",
  "Business Loan": "#0F766E",
  "Education Loan": "#DB2777",
  "Gold Loan": "#CA8A04",
  "Loan Against Property": "#EF4444",
};

export function LeadFunnelChart({ customers }: { customers: Customer[] }) {
  const navigate = useNavigate();
  const total = customers.length;
  const engaged = customers.filter((c) => c.digitalBehaviour.loanPageVisits > 2).length;
  const qualified = customers.filter((c) => c.lri >= 65).length;
  const highIntent = customers.filter((c) => c.intentScore >= 80).length;
  const converted = customers.filter((c) => c.priority === 1).length;

  const data = [
    { stage: "All Customers", value: total, to: "/opportunity-hub" },
    { stage: "Engaged", value: engaged, to: "/opportunity-hub" },
    { stage: "Qualified Leads", value: qualified, to: "/opportunity-hub?focus=qualified" },
    { stage: "High Intent", value: highIntent, to: "/opportunity-hub?focus=high-intent" },
    { stage: "Ready to Convert", value: converted, to: "/next-best-action" },
  ];

  return (
    <Card>
      <CardHeader title="Lead Funnel" subtitle="Portfolio progression toward conversion" />
      <div className="space-y-2.5">
        {data.map((d, i) => (
          <button key={d.stage} onClick={() => navigate(d.to)} className="group block w-full text-left">
            <div className="flex items-center justify-between text-xs mb-1">
              <span className="text-slate-600 group-hover:text-blue-600 transition">{d.stage}</span>
              <span className="font-semibold text-slate-800 tabular-nums">{d.value}</span>
            </div>
            <div className="h-2.5 rounded-full bg-slate-100 overflow-hidden">
              <div
                className="h-full rounded-full transition-all group-hover:opacity-100"
                style={{ width: `${(d.value / total) * 100}%`, background: `linear-gradient(90deg, #2563EB, #14B8A6)`, opacity: 1 - i * 0.12 }}
              />
            </div>
          </button>
        ))}
      </div>
    </Card>
  );
}

export function LoanDistributionChart({ customers }: { customers: Customer[] }) {
  const navigate = useNavigate();
  const counts: Record<string, number> = {};
  customers.forEach((c) => { counts[c.recommendedProduct] = (counts[c.recommendedProduct] || 0) + 1; });
  const data = Object.entries(counts).map(([name, value]) => ({ name, value }));

  const openProduct = (name: string) => navigate(`/opportunity-hub?product=${encodeURIComponent(name)}`);

  return (
    <Card>
      <CardHeader title="Loan Distribution" subtitle="Recommended products across portfolio · click to explore" />
      <div className="h-56 flex items-center">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={data}
              dataKey="value"
              nameKey="name"
              innerRadius={55}
              outerRadius={85}
              paddingAngle={2}
              onClick={(entry) => { if (entry?.name) openProduct(entry.name as string); }}
              className="cursor-pointer focus:outline-none"
            >
              {data.map((d) => <Cell key={d.name} fill={PRODUCT_COLORS[d.name]} className="cursor-pointer" />)}
            </Pie>
            <Tooltip contentStyle={{ borderRadius: 12, border: "1px solid #E5E7EB", fontSize: 12 }} />
          </PieChart>
        </ResponsiveContainer>
      </div>
      <div className="grid grid-cols-2 gap-1.5 mt-2">
        {data.map((d) => (
          <button
            key={d.name}
            onClick={() => openProduct(d.name)}
            className="flex items-center gap-1.5 text-xs text-slate-500 rounded-md px-1 py-0.5 text-left transition hover:bg-slate-50 hover:text-blue-600"
          >
            <span className="w-2 h-2 rounded-full shrink-0" style={{ background: PRODUCT_COLORS[d.name] }} />
            {d.name} ({d.value})
          </button>
        ))}
      </div>
    </Card>
  );
}

export function ConversionTrendChart() {
  const navigate = useNavigate();
  const data = [
    { month: "Feb", conversion: 58 },
    { month: "Mar", conversion: 61 },
    { month: "Apr", conversion: 64 },
    { month: "May", conversion: 66 },
    { month: "Jun", conversion: 69 },
    { month: "Jul", conversion: 72 },
  ];
  return (
    <Card>
      <CardHeader title="Conversion Trend" subtitle="Monthly loan-offer acceptance rate · click to open analytics" />
      <div className="h-56">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data} margin={{ left: -20, right: 10, top: 5 }} onClick={() => navigate("/analytics")} className="cursor-pointer">
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#F1F5F9" />
            <XAxis dataKey="month" tickLine={false} axisLine={false} tick={{ fontSize: 12, fill: "#94A3B8" }} />
            <YAxis tickLine={false} axisLine={false} tick={{ fontSize: 12, fill: "#94A3B8" }} domain={[40, 80]} />
            <Tooltip contentStyle={{ borderRadius: 12, border: "1px solid #E5E7EB", fontSize: 12 }} formatter={(v: any) => [`${v}%`, "Conversion"]} />
            <Line type="monotone" dataKey="conversion" stroke="#0F766E" strokeWidth={2.5} dot={{ r: 3.5, fill: "#0F766E" }} />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </Card>
  );
}

export function CustomerSegmentsChart({ customers }: { customers: Customer[] }) {
  const navigate = useNavigate();
  const counts: Record<string, number> = {};
  customers.forEach((c) => { counts[c.segment] = (counts[c.segment] || 0) + 1; });
  const data = Object.entries(counts).map(([segment, value]) => ({ segment, value }));

  return (
    <Card>
      <CardHeader title="Customer Segments" subtitle="Portfolio composition by occupation type · click a bar" />
      <div className="h-56">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data} margin={{ left: -20, right: 10, top: 5 }}>
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#F1F5F9" />
            <XAxis dataKey="segment" tickLine={false} axisLine={false} tick={{ fontSize: 11, fill: "#94A3B8" }} />
            <YAxis tickLine={false} axisLine={false} tick={{ fontSize: 12, fill: "#94A3B8" }} />
            <Tooltip contentStyle={{ borderRadius: 12, border: "1px solid #E5E7EB", fontSize: 12 }} cursor={{ fill: "rgba(37,99,235,0.06)" }} />
            <Bar
              dataKey="value"
              fill="#2563EB"
              radius={[8, 8, 0, 0]}
              maxBarSize={48}
              className="cursor-pointer"
              onClick={(_entry, index) => { const segment = data[index]?.segment; if (segment) navigate(`/opportunity-hub?segment=${encodeURIComponent(segment)}`); }}
            />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </Card>
  );
}

export function TopOpportunities({ customers }: { customers: Customer[] }) {
  const navigate = useNavigate();
  const top = [...customers].sort((a, b) => b.recommendedAmount * b.expectedAcceptance - a.recommendedAmount * a.expectedAcceptance).slice(0, 5);

  return (
    <Card>
      <CardHeader title="Top Opportunities" subtitle="Highest weighted-value recommendations" />
      <div className="space-y-2">
        {top.map((c, i) => (
          <button
            key={c.id}
            onClick={() => navigate(`/customer-360?id=${c.id}`)}
            className="w-full flex items-center gap-3 p-2.5 rounded-xl hover:bg-slate-50 transition text-left"
          >
            <span className="w-6 h-6 rounded-full bg-slate-100 flex items-center justify-center text-[11px] font-bold text-slate-500 shrink-0">{i + 1}</span>
            <span className="w-8 h-8 rounded-full flex items-center justify-center text-[10px] font-semibold text-white shrink-0" style={{ background: c.avatarColor }}>
              {initials(c.name)}
            </span>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-slate-800 truncate">{c.name}</p>
              <p className="text-xs text-slate-400">{c.recommendedProduct}</p>
            </div>
            <p className="text-sm font-bold text-slate-900 tabular-nums shrink-0">{formatINR(c.recommendedAmount, true)}</p>
          </button>
        ))}
      </div>
    </Card>
  );
}
