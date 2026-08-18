import { useEffect, useMemo, useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { motion } from "framer-motion";
import {
  CalendarPlus,
  ChevronRight,
  Clock3,
  Eye,
  FilePlus2,
  IndianRupee,
  Mail,
  MessageCircle,
  Phone,
  RefreshCw,
  Search,
  Sparkles,
  TrendingUp,
  UserPlus,
  Users,
  Zap,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Funnel,
  FunnelChart,
  LabelList,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { customers, branchPerformance } from "../data/customers";
import {
  buildNextBestActionRecords,
  type ActionPriority,
  type ActionStatus,
  type NextBestActionRecord,
} from "../data/nextBestActions";
import { Card, CardHeader } from "../components/common/Card";
import { Badge } from "../components/common/Badge";
import { AnimatedCounter } from "../components/common/AnimatedCounter";
import { ToastRegion, type ToastMessage } from "../components/common/Toast";
import { LiveActivityFeed } from "../components/common/LiveActivityFeed";
import { NextBestActionDetail } from "../components/next-best-action/NextBestActionDetail";
import { useBankingPlatform } from "../hooks/useBankingPlatform";
import { formatINR, initials } from "../utils/format";

const statusOptions: (ActionStatus | "All")[] = [
  "All",
  "Recommended",
  "In Progress",
  "Offer Sent",
  "Viewed",
  "Accepted",
  "Rejected",
  "Follow-up Due",
];

export default function NextBestAction() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const {
    actionStatuses: statuses,
    offerStatuses,
    lrsByCustomer,
    recordCustomerAction,
    setActionStatus,
    setOfferStatus,
    setUnderwritingStatus,
    assignWorkflowOwner,
  } = useBankingPlatform();
  const records = useMemo(() => buildNextBestActionRecords(customers), []);
  const raj = records.find((record) => record.customer.name === "Raj Kumar");
  const requestedRecord = records.find((record) => record.customer.id === searchParams.get("customer"));
  const [selectedId, setSelectedId] = useState(requestedRecord?.customer.id ?? raj?.customer.id ?? records[0].customer.id);
  const [query, setQuery] = useState(searchParams.get("rm") ?? "");
  const [statusFilter, setStatusFilter] = useState<ActionStatus | "All">("All");
  const [priorityFilter, setPriorityFilter] = useState<ActionPriority | "All">("All");
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [lastRefresh, setLastRefresh] = useState("just now");
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  useEffect(() => {
    const timer = window.setTimeout(() => setLoading(false), 700);
    return () => window.clearTimeout(timer);
  }, []);

  const selectedRecord = records.find((record) => record.customer.id === selectedId) ?? records[0];

  const filteredRecords = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();
    return records.filter((record) => {
      const status = statuses[record.customer.id];
      const matchesQuery = !normalizedQuery
        || record.customer.name.toLowerCase().includes(normalizedQuery)
        || record.customer.recommendedProduct.toLowerCase().includes(normalizedQuery)
        || record.customer.relationshipManager.toLowerCase().includes(normalizedQuery)
        || record.customer.branch.toLowerCase().includes(normalizedQuery);
      const matchesStatus = statusFilter === "All" || status === statusFilter;
      const matchesPriority = priorityFilter === "All" || record.priority === priorityFilter;
      return matchesQuery && matchesStatus && matchesPriority;
    });
  }, [priorityFilter, query, records, statusFilter, statuses]);

  const offersSent = Object.values(statuses).filter((status) => ["Offer Sent", "Viewed", "Accepted"].includes(status)).length;
  const accepted = Object.values(statuses).filter((status) => status === "Accepted").length;
  const engaged = Object.values(statuses).filter((status) => ["Viewed", "Accepted", "Rejected"].includes(status)).length;
  const expectedRevenue = records.reduce((sum, record) => sum + record.expectedRevenue, 0);
  const highPriority = records.filter((record) => record.priority === "Critical" || record.priority === "High").length;
  const followUps = Object.values(statuses).filter((status) => status === "Follow-up Due").length;
  const responseRate = Math.round((engaged / Math.max(offersSent, 1)) * 100);

  const kpis: KPI[] = [
    { label: "Today's Recommended Actions", value: records.length, icon: Zap, tone: "text-blue-600 bg-blue-50", sub: "+6 since yesterday" },
    { label: "High Priority Customers", value: highPriority, icon: Users, tone: "text-red-600 bg-red-50", sub: "Contact before 5 PM" },
    { label: "Offers Ready", value: records.filter((record) => statuses[record.customer.id] === "Recommended").length, icon: FilePlus2, tone: "text-violet-600 bg-violet-50", sub: "AI terms prepared" },
    { label: "Expected Revenue", value: expectedRevenue, format: (value) => formatINR(value, true), icon: IndianRupee, tone: "text-emerald-600 bg-emerald-50", sub: "Relationship revenue" },
    { label: "Pending Follow-ups", value: followUps, icon: Clock3, tone: "text-amber-600 bg-amber-50", sub: "2 due within 3 hours" },
    { label: "Customer Response Rate", value: responseRate, format: (value) => `${Math.round(value)}%`, icon: TrendingUp, tone: "text-teal-600 bg-teal-50", sub: "+8% vs last month" },
  ];

  function notify(title: string, description?: string, tone: "success" | "info" = "success") {
    const id = Date.now();
    setToasts((current) => [...current, { id, title, description, tone }]);
    window.setTimeout(() => setToasts((current) => current.filter((toast) => toast.id !== id)), 3600);
  }

  function addActivity(description: string) {
    recordCustomerAction(selectedRecord.customer.id, description);
  }

  function updateStatus(customerId: string, status: ActionStatus) {
    setActionStatus(customerId, status);
  }

  function quickAction(action: string, record = selectedRecord) {
    if (action === "Open Underwriting") {
      setUnderwritingStatus(record.customer.id, "In Review");
      navigate(`/underwriting?customer=${record.customer.id}`);
      return;
    }

    if (action === "Assign RM") {
      assignWorkflowOwner(record.customer.id, "Sarah Thomas");
    } else if (action.includes("Send") || action.includes("WhatsApp") || action.includes("Email")) {
      setOfferStatus(record.customer.id, "Sent");
    } else {
      recordCustomerAction(record.customer.id, action);
    }
    notify(`${action} initiated`, `${record.customer.relationshipManager} owns the next step.`);
  }

  function tableAction(action: string, record: NextBestActionRecord) {
    setSelectedId(record.customer.id);
    if (action === "View") {
      navigate(`/customer-360?id=${record.customer.id}`);
      return;
    }
    if (action === "Generate Offer") {
      recordCustomerAction(record.customer.id, action);
      notify("Offer workspace opened", `${record.customer.name}'s personalised terms are ready below.`, "info");
      window.requestAnimationFrame(() => document.getElementById("selected-action-detail")?.scrollIntoView({ behavior: "smooth", block: "start" }));
      return;
    }
    quickAction(action, record);
  }

  function refreshData() {
    setRefreshing(true);
    window.setTimeout(() => {
      setRefreshing(false);
      setLastRefresh("just now");
      recordCustomerAction(selectedRecord.customer.id, "Portfolio signals refreshed");
      notify("Recommendations refreshed", "Financial signals and action priorities are up to date.");
    }, 750);
  }

  const branchData = [...branchPerformance]
    .sort((a, b) => b.revenue - a.revenue)
    .slice(0, 5)
    .map((branch) => ({ branch: branch.branch.replace(" Branch", ""), revenue: Math.round(branch.revenue / 100000) }));

  const funnelData = [
    { name: "Recommendations", value: records.length, fill: "#2563EB" },
    { name: "Offers Sent", value: Math.max(offersSent, 1), fill: "#0EA5E9" },
    { name: "Viewed", value: Math.max(engaged, 1), fill: "#14B8A6" },
    { name: "Accepted", value: Math.max(accepted, 1), fill: "#22C55E" },
  ];

  const rmCounts = records.reduce<Record<string, number>>((counts, record) => {
    counts[record.customer.relationshipManager] = (counts[record.customer.relationshipManager] ?? 0) + 1;
    return counts;
  }, {});
  const topRM = Object.entries(rmCounts).sort((a, b) => b[1] - a[1])[0]?.[0] ?? "Sarah Thomas";

  return (
    <div className="space-y-6">
      <ToastRegion toasts={toasts} onDismiss={(id) => setToasts((current) => current.filter((toast) => toast.id !== id))} />

      <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-2xl font-bold tracking-tight text-slate-900">Next Best Action</h1>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-2.5 py-1 text-[11px] font-semibold text-emerald-700 ring-1 ring-inset ring-emerald-200">
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-500" /> Live
            </span>
          </div>
          <p className="mt-1 text-sm text-slate-500">AI-prioritised customer engagement, offer orchestration, and outcome tracking.</p>
        </div>
        <div className="flex items-center gap-3">
          <div className="hidden text-right sm:block">
            <p className="text-xs text-slate-400">Last refreshed</p>
            <p className="text-xs font-medium text-slate-600">{lastRefresh}</p>
          </div>
          <button
            onClick={refreshData}
            disabled={refreshing}
            className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm font-medium text-slate-600 shadow-sm transition hover:bg-slate-50 disabled:opacity-60"
          >
            <RefreshCw size={15} className={refreshing ? "animate-spin" : ""} />
            {refreshing ? "Refreshing…" : "Refresh signals"}
          </button>
        </div>
      </div>

      {loading ? (
        <DashboardSkeleton />
      ) : (
        <>
          <div className="grid grid-cols-2 gap-4 lg:grid-cols-3 xl:grid-cols-6">
            {kpis.map((kpi, index) => (
              <motion.div
                key={kpi.label}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: index * 0.05 }}
              >
                <Card padded={false} className="h-full p-4" hover>
                  <div className={`mb-3 flex h-9 w-9 items-center justify-center rounded-lg ${kpi.tone}`}>
                    <kpi.icon size={16} />
                  </div>
                  <p className="text-2xl font-bold leading-tight text-slate-900 tabular-nums">
                    <AnimatedCounter value={kpi.value} format={kpi.format} />
                  </p>
                  <p className="mt-1 text-xs font-medium text-slate-600">{kpi.label}</p>
                  <p className="mt-1.5 text-[11px] text-slate-400">{kpi.sub}</p>
                </Card>
              </motion.div>
            ))}
          </div>

          <Card padded={false} className="overflow-hidden">
            <div className="flex flex-col gap-4 p-6 pb-4 xl:flex-row xl:items-start xl:justify-between">
              <CardHeader title="Customer Action Queue" subtitle={`${filteredRecords.length} of ${records.length} customers shown · ranked by readiness, urgency, and revenue`} />
              <div className="flex flex-col gap-2 sm:flex-row">
                <label className="relative min-w-[240px]">
                  <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                  <input
                    value={query}
                    onChange={(event) => setQuery(event.target.value)}
                    placeholder="Search customer, product, RM…"
                    className="w-full rounded-lg border border-slate-200 bg-slate-50 py-2 pl-9 pr-3 text-xs text-slate-700 outline-none transition focus:border-blue-400 focus:ring-2 focus:ring-blue-500/20"
                  />
                </label>
                <select
                  value={priorityFilter}
                  onChange={(event) => setPriorityFilter(event.target.value as ActionPriority | "All")}
                  className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs text-slate-600 outline-none focus:border-blue-400"
                >
                  <option value="All">All priorities</option>
                  <option value="Critical">Critical</option>
                  <option value="High">High</option>
                  <option value="Medium">Medium</option>
                  <option value="Low">Low</option>
                </select>
                <select
                  value={statusFilter}
                  onChange={(event) => setStatusFilter(event.target.value as ActionStatus | "All")}
                  className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs text-slate-600 outline-none focus:border-blue-400"
                >
                  {statusOptions.map((status) => <option key={status} value={status}>{status === "All" ? "All statuses" : status}</option>)}
                </select>
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full min-w-[1460px] text-sm">
                <thead>
                  <tr className="border-y border-slate-100 bg-slate-50/70 text-left text-[11px] uppercase tracking-wide text-slate-500">
                    <th className="px-5 py-3 font-medium">Customer</th>
                    <th className="px-3 py-3 font-medium">LRS</th>
                    <th className="px-3 py-3 font-medium">Recommended Loan</th>
                    <th className="px-3 py-3 font-medium">AI Confidence</th>
                    <th className="px-3 py-3 font-medium">Next Best Action</th>
                    <th className="px-3 py-3 font-medium">Priority</th>
                    <th className="px-3 py-3 font-medium">Expected Revenue</th>
                    <th className="px-3 py-3 font-medium">Deadline</th>
                    <th className="px-3 py-3 font-medium">Status</th>
                    <th className="px-3 py-3 font-medium">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredRecords.map((record) => {
                    const selected = selectedId === record.customer.id;
                    const status = statuses[record.customer.id];
                    return (
                      <tr
                        key={record.customer.id}
                        onClick={() => setSelectedId(record.customer.id)}
                        className={`cursor-pointer border-b border-slate-50 transition last:border-0 ${selected ? "bg-blue-50/60 shadow-[inset_3px_0_0_#2563EB]" : "hover:bg-slate-50/70"}`}
                      >
                        <td className="px-5 py-3.5">
                          <div className="flex items-center gap-2.5">
                            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-[11px] font-semibold text-white" style={{ background: record.customer.avatarColor }}>
                              {initials(record.customer.name)}
                            </span>
                            <div>
                              <p className="font-semibold text-slate-800">{record.customer.name}</p>
                              <p className="mt-0.5 text-[11px] text-slate-400">{record.customer.relationshipManager} · {record.customer.city}</p>
                            </div>
                          </div>
                        </td>
                        <td className="px-3 py-3.5">
                          <div className="flex items-center gap-2">
                            <span className={`text-base font-bold tabular-nums ${(lrsByCustomer[record.customer.id] ?? record.customer.lri) >= 90 ? "text-emerald-600" : "text-blue-600"}`}>{lrsByCustomer[record.customer.id] ?? record.customer.lri}</span>
                            <span className="h-1.5 w-12 overflow-hidden rounded-full bg-slate-100">
                              <span className="block h-full rounded-full bg-blue-500" style={{ width: `${lrsByCustomer[record.customer.id] ?? record.customer.lri}%` }} />
                            </span>
                          </div>
                        </td>
                        <td className="px-3 py-3.5">
                          <p className="font-medium text-slate-700">{record.customer.recommendedProduct}</p>
                          <p className="mt-0.5 text-xs text-slate-400">{formatINR(record.customer.recommendedAmount, true)}</p>
                        </td>
                        <td className="px-3 py-3.5">
                          <p className="font-semibold text-slate-700 tabular-nums">{record.customer.recommendationConfidence}%</p>
                          <p className="mt-0.5 text-[11px] text-slate-400">{record.customer.evidenceStrength} evidence</p>
                        </td>
                        <td className="px-3 py-3.5">
                          <p className="max-w-[170px] font-semibold text-slate-800">{record.action}</p>
                          <p className="mt-0.5 text-[11px] text-slate-400">{record.customer.nextBestAction.suggestedContactWindow}</p>
                        </td>
                        <td className="px-3 py-3.5"><PriorityBadge priority={record.priority} /></td>
                        <td className="px-3 py-3.5 font-semibold text-slate-700 tabular-nums">{formatINR(record.expectedRevenue, true)}</td>
                        <td className="px-3 py-3.5">
                          <span className="inline-flex items-center gap-1.5 text-xs text-slate-600"><Clock3 size={12} className="text-slate-400" /> {record.deadline}</span>
                        </td>
                        <td className="px-3 py-3.5"><StatusBadge status={status} /></td>
                        <td className="px-3 py-3.5">
                          <div className="flex items-center gap-1">
                            <TableAction icon={Eye} label="View" onClick={() => tableAction("View", record)} />
                            <TableAction icon={Phone} label="Call" onClick={() => tableAction("Call Customer", record)} />
                            <TableAction icon={FilePlus2} label="Generate Offer" onClick={() => tableAction("Generate Offer", record)} />
                            <TableAction icon={CalendarPlus} label="Schedule Meeting" onClick={() => tableAction("Schedule Meeting", record)} />
                            <TableAction icon={Mail} label="Send Email" onClick={() => tableAction("Send Email", record)} />
                            <TableAction icon={MessageCircle} label="WhatsApp" onClick={() => tableAction("WhatsApp Offer", record)} />
                            <TableAction icon={UserPlus} label="Assign RM" onClick={() => tableAction("Assign RM", record)} />
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                  {filteredRecords.length === 0 && (
                    <tr>
                      <td colSpan={10} className="px-6 py-12 text-center text-sm text-slate-400">
                        No customers match the selected filters.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </Card>

          <div id="selected-action-detail" className="scroll-mt-20">
            <div className="mb-3 flex items-center gap-2 text-sm text-slate-500">
              <Sparkles size={15} className="text-blue-600" />
              Selected intelligence for <span className="font-semibold text-slate-800">{selectedRecord.customer.name}</span>
              <ChevronRight size={14} className="text-slate-300" />
              <span>{selectedRecord.customer.recommendedProduct}</span>
            </div>
            <NextBestActionDetail
              key={selectedRecord.customer.id}
              record={selectedRecord}
              status={statuses[selectedRecord.customer.id]}
              offerStatus={offerStatuses[selectedRecord.customer.id]}
              onStatusChange={(status) => updateStatus(selectedRecord.customer.id, status)}
              onOfferStatusChange={(status) => setOfferStatus(selectedRecord.customer.id, status)}
              onQuickAction={(action) => quickAction(action)}
              onNotify={notify}
              onActivity={addActivity}
            />
          </div>

          <div className="grid grid-cols-1 gap-6 xl:grid-cols-[1fr_360px]">
            <Card>
              <CardHeader title="Executive Insights" subtitle="Portfolio impact of the Next Best Action programme" />
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                <ExecutiveMetric label="Revenue Opportunity" value={formatINR(records.reduce((sum, record) => sum + record.customer.recommendedAmount, 0), true)} />
                <ExecutiveMetric label="Today's Opportunities" value={records.filter((record) => record.deadline.startsWith("Today")).length.toString()} />
                <ExecutiveMetric label="Offers Sent" value={offersSent.toString()} />
                <ExecutiveMetric label="Acceptance Rate" value={`${Math.round((accepted / Math.max(offersSent, 1)) * 100)}%`} />
                <ExecutiveMetric label="RM Productivity" value="18 actions/day" />
                <ExecutiveMetric label="Top Performing RM" value={topRM} />
                <ExecutiveMetric label="Top Branch" value={branchPerformance[0]?.branch ?? "BKC Branch"} />
                <ExecutiveMetric label="Expected Monthly Revenue" value={formatINR(expectedRevenue * 3.2, true)} />
              </div>

              <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-2">
                <div>
                  <p className="mb-3 text-xs font-semibold uppercase tracking-wide text-slate-500">Branch Leaderboard · ₹ Lakh</p>
                  <div className="h-60">
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={branchData} layout="vertical" margin={{ left: 8, right: 20 }}>
                        <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="#F1F5F9" />
                        <XAxis type="number" tickLine={false} axisLine={false} tick={{ fontSize: 10, fill: "#94A3B8" }} />
                        <YAxis type="category" dataKey="branch" width={105} tickLine={false} axisLine={false} tick={{ fontSize: 10, fill: "#475569" }} />
                        <Tooltip contentStyle={{ borderRadius: 12, border: "1px solid #E2E8F0", fontSize: 12 }} />
                        <Bar dataKey="revenue" fill="#2563EB" radius={[0, 6, 6, 0]} maxBarSize={20} />
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                </div>
                <div>
                  <p className="mb-3 text-xs font-semibold uppercase tracking-wide text-slate-500">Conversion Funnel</p>
                  <div className="h-60">
                    <ResponsiveContainer width="100%" height="100%">
                      <FunnelChart>
                        <Tooltip contentStyle={{ borderRadius: 12, border: "1px solid #E2E8F0", fontSize: 12 }} />
                        <Funnel dataKey="value" data={funnelData} isAnimationActive>
                          {funnelData.map((entry) => <Cell key={entry.name} fill={entry.fill} />)}
                          <LabelList position="right" fill="#475569" stroke="none" dataKey="name" fontSize={11} />
                        </Funnel>
                      </FunnelChart>
                    </ResponsiveContainer>
                  </div>
                </div>
              </div>
            </Card>

            <LiveActivityFeed limit={7} compact />
          </div>
        </>
      )}
    </div>
  );
}

interface KPI {
  label: string;
  value: number;
  format?: (value: number) => string;
  icon: LucideIcon;
  tone: string;
  sub: string;
}

function PriorityBadge({ priority }: { priority: ActionPriority }) {
  const tone = priority === "Critical" ? "red" : priority === "High" ? "amber" : priority === "Medium" ? "blue" : "slate";
  return <Badge tone={tone}>{priority}</Badge>;
}

function StatusBadge({ status }: { status: ActionStatus }) {
  const tone = status === "Accepted"
    ? "green"
    : status === "Rejected"
      ? "red"
      : status === "Follow-up Due"
        ? "amber"
        : status === "Offer Sent" || status === "Viewed"
          ? "blue"
          : status === "In Progress"
            ? "violet"
            : "slate";
  return <Badge tone={tone}>{status}</Badge>;
}

function TableAction({
  icon: Icon,
  label,
  onClick,
}: {
  icon: LucideIcon;
  label: string;
  onClick: () => void;
}) {
  return (
    <button
      onClick={(event) => {
        event.stopPropagation();
        onClick();
      }}
      title={label}
      aria-label={label}
      className="flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-500 transition hover:border-blue-200 hover:bg-blue-50 hover:text-blue-700"
    >
      <Icon size={13.5} />
    </button>
  );
}

function ExecutiveMetric({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-xl bg-slate-50 p-3">
      <p className="text-[10px] font-medium uppercase tracking-wide text-slate-400">{label}</p>
      <p className="mt-1.5 truncate text-sm font-bold text-slate-900" title={value}>{value}</p>
    </div>
  );
}

function DashboardSkeleton() {
  return (
    <div className="space-y-6" aria-label="Loading Next Best Action dashboard">
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-3 xl:grid-cols-6">
        {Array.from({ length: 6 }).map((_, index) => (
          <div key={index} className="h-36 animate-pulse rounded-2xl border border-slate-200 bg-white p-4">
            <div className="h-9 w-9 rounded-lg bg-slate-100" />
            <div className="mt-4 h-6 w-16 rounded bg-slate-100" />
            <div className="mt-2 h-3 w-28 rounded bg-slate-100" />
          </div>
        ))}
      </div>
      <div className="h-[430px] animate-pulse rounded-2xl border border-slate-200 bg-white p-6">
        <div className="h-5 w-52 rounded bg-slate-100" />
        <div className="mt-6 space-y-3">
          {Array.from({ length: 7 }).map((_, index) => <div key={index} className="h-11 rounded bg-slate-50" />)}
        </div>
      </div>
    </div>
  );
}
