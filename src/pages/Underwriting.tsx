import { useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { customers } from "../data/customers";
import { Card, CardHeader } from "../components/common/Card";
import { Badge } from "../components/common/Badge";
import { riskTone } from "../utils/badgeTone";
import { formatINR, initials } from "../utils/format";
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, CartesianGrid } from "recharts";
import {
  ArrowRight,
  BadgeCheck,
  Building2,
  CheckCircle2,
  ClipboardCheck,
  FileCheck2,
  FileWarning,
  Landmark,
  ChevronDown,
  History,
  ScanFace,
  ShieldAlert,
  ShieldCheck,
  ShieldX,
  Sparkles,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { useBankingPlatform } from "../hooks/useBankingPlatform";
import { WORKFLOW_STAGES } from "../state/BankingPlatformContext";

const RISK_COLORS: Record<string, string> = { "Low Risk": "#22C55E", "Moderate Risk": "#F59E0B", "Elevated Risk": "#EF4444" };

export default function Underwriting() {
  const navigate = useNavigate();
  const [params, setParams] = useSearchParams();
  const [sortKey, setSortKey] = useState<"risk" | "emi" | "credit">("risk");
  const { workflows, events, underwritingStatuses, setUnderwritingStatus, lrsByCustomer } = useBankingPlatform();
  const defaultCustomer = customers.find((customer) => customer.name === "Sneha Reddy") ?? customers[0];
  const selectedCustomer = customers.find((customer) => customer.id === params.get("customer")) ?? defaultCustomer;
  const workflow = workflows[selectedCustomer.id];
  const underwritingStatus = underwritingStatuses[selectedCustomer.id] ?? "Not Started";
  const selectedLrs = lrsByCustomer[selectedCustomer.id] ?? selectedCustomer.lri;
  const approvalProgress = underwritingStatus === "Approved"
    ? 100
    : underwritingStatus === "Recommended"
      ? 86
      : underwritingStatus === "Documents Pending"
        ? 48
        : underwritingStatus === "In Review"
          ? 66
          : 18;

  const riskCounts: Record<string, number> = {};
  customers.forEach((c) => { riskCounts[c.riskCategory] = (riskCounts[c.riskCategory] || 0) + 1; });
  const riskData = Object.entries(riskCounts).map(([name, value]) => ({ name, value }));

  const emiToIncomeBuckets = [
    { bucket: "< 20%", count: 0 },
    { bucket: "20–35%", count: 0 },
    { bucket: "35–50%", count: 0 },
    { bucket: "> 50%", count: 0 },
  ];
  customers.forEach((c) => {
    const ratio = (c.currentEMI / c.monthlyIncome) * 100;
    if (ratio < 20) emiToIncomeBuckets[0].count++;
    else if (ratio < 35) emiToIncomeBuckets[1].count++;
    else if (ratio < 50) emiToIncomeBuckets[2].count++;
    else emiToIncomeBuckets[3].count++;
  });

  const auditTrail = events.filter((event) => event.customerId === selectedCustomer.id).slice(0, 5);

  const sorted = [...customers].sort((a, b) => {
    if (sortKey === "risk") return (a.riskCategory > b.riskCategory ? 1 : -1);
    if (sortKey === "emi") return (b.currentEMI / b.monthlyIncome) - (a.currentEMI / a.monthlyIncome);
    return b.creditScore - a.creditScore;
  });

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900 tracking-tight">Underwriting</h1>
        <p className="text-slate-500 text-sm mt-1">Repayment capacity, risk categorisation, and credit summaries for lending decisions.</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <RiskSummaryCard icon={ShieldCheck} label="Low Risk" value={riskCounts["Low Risk"] ?? 0} color="text-emerald-600 bg-emerald-50" />
        <RiskSummaryCard icon={ShieldAlert} label="Moderate Risk" value={riskCounts["Moderate Risk"] ?? 0} color="text-amber-600 bg-amber-50" />
        <RiskSummaryCard icon={ShieldX} label="Elevated Risk" value={riskCounts["Elevated Risk"] ?? 0} color="text-red-600 bg-red-50" />
      </div>

      <Card>
        <div className="flex flex-col gap-4 border-b border-slate-100 pb-5 lg:flex-row lg:items-start lg:justify-between">
          <div className="flex items-center gap-4">
            <span className="flex h-12 w-12 items-center justify-center rounded-xl text-sm font-bold text-white" style={{ background: selectedCustomer.avatarColor }}>
              {initials(selectedCustomer.name)}
            </span>
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <h2 className="text-lg font-bold text-slate-900">{selectedCustomer.name}</h2>
                <Badge tone={underwritingStatus === "Approved" ? "green" : underwritingStatus === "Documents Pending" ? "amber" : "blue"}>{underwritingStatus}</Badge>
                <Badge tone={riskTone(selectedCustomer.riskCategory)}>{selectedCustomer.riskCategory}</Badge>
              </div>
              <p className="mt-1 text-sm text-slate-500">{selectedCustomer.recommendedProduct} · {formatINR(selectedCustomer.recommendedAmount, true)} · Owner {workflow?.owner ?? selectedCustomer.relationshipManager}</p>
            </div>
          </div>
          <button
            onClick={() => navigate(`/customer-360?id=${selectedCustomer.id}`)}
            className="inline-flex items-center gap-2 rounded-lg border border-slate-200 px-3 py-2 text-xs font-semibold text-slate-600 transition hover:bg-slate-50"
          >
            Open Customer 360 <ArrowRight size={13} />
          </button>
        </div>

        <div className="mt-5 grid gap-5 xl:grid-cols-[1.15fr_0.85fr]">
          <div>
            <div className="mb-3 flex items-center justify-between">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">Credit Assessment</p>
                <p className="mt-1 text-sm text-slate-500">Eligibility, verification, fraud, compliance, and bureau checks</p>
              </div>
              <span className="text-sm font-bold text-blue-600">{approvalProgress}%</span>
            </div>
            <div className="mb-4 h-2 overflow-hidden rounded-full bg-slate-100">
              <div className="h-full rounded-full bg-gradient-to-r from-blue-600 to-teal-500 transition-all" style={{ width: `${approvalProgress}%` }} />
            </div>
            <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
              <AssessmentCheck icon={BadgeCheck} label="Eligibility" value={selectedLrs >= 75 ? "Eligible" : "Conditional"} tone={selectedLrs >= 75 ? "green" : "amber"} detail={`Live LRS ${selectedLrs}/100 with ${selectedCustomer.evidenceStrength.toLowerCase()} evidence. ${selectedLrs >= 75 ? "Meets the eligibility threshold for the recommended facility." : "Below threshold — recommend conditional approval with additional covenants."}`} />
              <AssessmentCheck icon={FileCheck2} label="Income Verification" value={underwritingStatus === "Documents Pending" ? "Pending" : "Verified"} tone={underwritingStatus === "Documents Pending" ? "amber" : "green"} detail={`Declared monthly income ${formatINR(selectedCustomer.monthlyIncome, true)} corroborated by 6 months of bank statements. Current EMI-to-income ${Math.round((selectedCustomer.currentEMI / selectedCustomer.monthlyIncome) * 100)}%.`} />
              <AssessmentCheck icon={ScanFace} label="KYC" value="Verified" tone="green" detail="PAN and Aadhaar validated against government registries. Address proof matched to declared residence. No mismatches detected." />
              <AssessmentCheck icon={Landmark} label="AML Screening" value="Clear" tone="green" detail="Screened against sanctions, PEP, and adverse-media watchlists. No hits returned. Transaction pattern consistent with declared profile." />
              <AssessmentCheck icon={ShieldAlert} label="Fraud Risk" value={selectedCustomer.riskCategory === "Elevated Risk" ? "Review" : "Low"} tone={selectedCustomer.riskCategory === "Elevated Risk" ? "amber" : "green"} detail={`Device, velocity, and identity signals evaluated. Risk category ${selectedCustomer.riskCategory}. ${selectedCustomer.riskCategory === "Elevated Risk" ? "Manual review recommended before disbursement." : "No fraud indicators flagged."}`} />
              <AssessmentCheck icon={Building2} label="Credit Bureau" value={`${selectedCustomer.creditScore} · ${selectedCustomer.creditScore >= 750 ? "Strong" : "Acceptable"}`} tone={selectedCustomer.creditScore >= 700 ? "green" : "amber"} detail={`Bureau score ${selectedCustomer.creditScore}. ${selectedCustomer.loanHistory.length} tradelines on record with ${selectedCustomer.loanHistory.filter((loan) => loan.status === "Active").length} active. Repayment history reviewed for delinquencies.`} />
            </div>

            <div className="mt-4 rounded-xl border border-blue-100 bg-blue-50/50 p-4">
              <div className="flex items-start gap-3">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-blue-100 text-blue-700"><Sparkles size={16} /></span>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wide text-blue-700">AI Recommendation</p>
                  <p className="mt-1 text-sm font-bold text-slate-900">{selectedCustomer.recommendationConfidence >= 85 ? "Recommend approval" : "Recommend conditional approval"}</p>
                  <p className="mt-1 text-xs leading-relaxed text-slate-600">
                    {selectedCustomer.recommendationConfidence}% confidence based on live LRS {selectedLrs}, income stability, {selectedCustomer.creditScore} bureau score,
                    {" "}{Math.round((selectedCustomer.currentEMI / selectedCustomer.monthlyIncome) * 100)}% current EMI-to-income, and {selectedCustomer.evidenceStrength.toLowerCase()} evidence.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div>
            <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">Document Checklist</p>
            <div className="mt-3 space-y-2">
              {getDocumentChecklist(selectedCustomer.segment, underwritingStatus).map((document) => (
                <div key={document.name} className="flex items-center gap-3 rounded-lg border border-slate-100 px-3 py-2.5">
                  {document.complete ? <CheckCircle2 size={15} className="text-emerald-600" /> : <FileWarning size={15} className="text-amber-600" />}
                  <span className="flex-1 text-sm text-slate-600">{document.name}</span>
                  <Badge tone={document.complete ? "green" : "amber"}>{document.complete ? "Verified" : "Required"}</Badge>
                </div>
              ))}
            </div>

            <p className="mt-5 text-xs font-semibold uppercase tracking-wide text-slate-400">Approval Matrix</p>
            <div className="mt-3 space-y-2">
              {getApprovalMatrix(selectedCustomer.recommendedAmount).map((level, index) => (
                <div key={level} className="flex items-center gap-3 text-sm">
                  <span className={`flex h-6 w-6 items-center justify-center rounded-full text-[10px] font-bold ${index === 0 ? "bg-blue-600 text-white" : "bg-slate-100 text-slate-500"}`}>{index + 1}</span>
                  <span className="text-slate-600">{level}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-5 flex flex-wrap gap-2 border-t border-slate-100 pt-5">
          <DecisionButton icon={ClipboardCheck} label="Start Review" onClick={() => setUnderwritingStatus(selectedCustomer.id, "In Review")} />
          <DecisionButton icon={FileWarning} label="Request Documents" onClick={() => setUnderwritingStatus(selectedCustomer.id, "Documents Pending")} tone="warning" />
          <DecisionButton icon={ShieldCheck} label="Recommend Approval" onClick={() => setUnderwritingStatus(selectedCustomer.id, "Recommended")} tone="success" />
          <DecisionButton icon={CheckCircle2} label="Approve Loan" onClick={() => setUnderwritingStatus(selectedCustomer.id, "Approved")} tone="primary" />
        </div>

        <div className="mt-5 border-t border-slate-100 pt-5">
          <details className="group">
            <summary className="flex cursor-pointer items-center gap-2 text-xs font-semibold uppercase tracking-wide text-slate-400">
              <History size={13} /> Decision History &amp; Audit Trail
              <ChevronDown size={13} className="ml-auto transition group-open:rotate-180" />
            </summary>
            <div className="mt-3 space-y-2">
              {(workflow?.steps.filter((step) => step.status !== "Pending") ?? []).map((step) => (
                <div key={step.stage} className="flex items-center gap-3 rounded-lg bg-slate-50 px-3 py-2 text-xs">
                  <span className="font-medium text-slate-600">{step.stage}</span>
                  <Badge tone={step.status === "Completed" ? "green" : "blue"} className="ml-auto">{step.status}</Badge>
                </div>
              ))}
              {auditTrail.map((entry) => (
                <div key={entry.id} className="flex gap-3 rounded-lg border border-slate-100 px-3 py-2 text-xs">
                  <span className="font-medium text-slate-700">{entry.title}</span>
                  <span className="ml-auto text-slate-400">{entry.description}</span>
                </div>
              ))}
              {(workflow?.steps.filter((step) => step.status !== "Pending").length ?? 0) === 0 && auditTrail.length === 0 && (
                <p className="rounded-lg bg-slate-50 px-3 py-2 text-xs text-slate-400">No underwriting decisions recorded yet.</p>
              )}
            </div>
          </details>
        </div>

        <div className="mt-5 overflow-x-auto border-t border-slate-100 pt-5">
          <p className="mb-3 text-xs font-semibold uppercase tracking-wide text-slate-400">Decision Timeline</p>
          <div className="flex min-w-[780px]">
            {WORKFLOW_STAGES.slice(4, 9).map((stage, index, stages) => {
              const currentIndex = workflow ? WORKFLOW_STAGES.indexOf(workflow.currentStage) : 0;
              const stageIndex = WORKFLOW_STAGES.indexOf(stage);
              const complete = stageIndex < currentIndex;
              const active = stageIndex === currentIndex;
              return (
                <div key={stage} className="relative flex flex-1 flex-col items-center text-center">
                  {index < stages.length - 1 && <span className={`absolute left-1/2 top-3 h-0.5 w-full ${complete ? "bg-blue-300" : "bg-slate-200"}`} />}
                  <span className={`relative z-10 h-6 w-6 rounded-full border-2 ${active ? "border-blue-600 bg-blue-600 ring-4 ring-blue-100" : complete ? "border-blue-300 bg-blue-50" : "border-slate-200 bg-white"}`} />
                  <span className={`mt-2 text-[10px] font-medium ${active ? "text-blue-700" : "text-slate-400"}`}>{stage}</span>
                </div>
              );
            })}
          </div>
        </div>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader title="Risk Category Distribution" subtitle="Portfolio-wide underwriting risk profile" />
          <div className="h-56">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={riskData} dataKey="value" nameKey="name" innerRadius={55} outerRadius={85} paddingAngle={2}>
                  {riskData.map((d) => <Cell key={d.name} fill={RISK_COLORS[d.name]} />)}
                </Pie>
                <Tooltip contentStyle={{ borderRadius: 12, border: "1px solid #E5E7EB", fontSize: 12 }} />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </Card>

        <Card>
          <CardHeader title="EMI-to-Income Distribution" subtitle="Repayment capacity headroom across customers" />
          <div className="h-56">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={emiToIncomeBuckets} margin={{ left: -20, right: 10, top: 5 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#F1F5F9" />
                <XAxis dataKey="bucket" tickLine={false} axisLine={false} tick={{ fontSize: 11, fill: "#94A3B8" }} />
                <YAxis tickLine={false} axisLine={false} tick={{ fontSize: 12, fill: "#94A3B8" }} />
                <Tooltip contentStyle={{ borderRadius: 12, border: "1px solid #E5E7EB", fontSize: 12 }} />
                <Bar dataKey="count" fill="#0F766E" radius={[8, 8, 0, 0]} maxBarSize={48} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Card>
      </div>

      <Card padded={false} className="overflow-hidden">
        <div className="p-6 pb-4 flex items-center justify-between">
          <CardHeader title="Credit Summary" subtitle="Full underwriting view for the portfolio" />
          <div className="flex gap-1.5 -mt-4">
            {(["risk", "emi", "credit"] as const).map((k) => (
              <button
                key={k}
                onClick={() => setSortKey(k)}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition ${sortKey === k ? "bg-blue-600 border-blue-600 text-white" : "bg-white border-slate-200 text-slate-600"}`}
              >
                Sort: {k === "risk" ? "Risk" : k === "emi" ? "EMI Ratio" : "Credit Score"}
              </button>
            ))}
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-y border-slate-100 bg-slate-50/60 text-left text-xs text-slate-500 uppercase tracking-wide">
                <th className="px-6 py-3 font-medium">Customer</th>
                <th className="px-4 py-3 font-medium">Risk Category</th>
                <th className="px-4 py-3 font-medium">Credit Score</th>
                <th className="px-4 py-3 font-medium">Monthly Income</th>
                <th className="px-4 py-3 font-medium">EMI-to-Income</th>
                <th className="px-4 py-3 font-medium">Recommended Product</th>
              </tr>
            </thead>
            <tbody>
              {sorted.map((c) => {
                const ratio = Math.round((c.currentEMI / c.monthlyIncome) * 100);
                return (
                  <tr
                    key={c.id}
                    onClick={() => setParams({ customer: c.id })}
                    className={`border-b border-slate-50 last:border-0 hover:bg-blue-50/30 cursor-pointer transition ${selectedCustomer.id === c.id ? "bg-blue-50/50" : ""}`}
                  >
                    <td className="px-6 py-3">
                      <div className="flex items-center gap-2.5">
                        <span className="w-7 h-7 rounded-full flex items-center justify-center text-[10px] font-semibold text-white shrink-0" style={{ background: c.avatarColor }}>
                          {initials(c.name)}
                        </span>
                        <span className="font-medium text-slate-800">{c.name}</span>
                      </div>
                    </td>
                    <td className="px-4 py-3"><Badge tone={riskTone(c.riskCategory)}>{c.riskCategory}</Badge></td>
                    <td className="px-4 py-3 tabular-nums text-slate-700">{c.creditScore}</td>
                    <td className="px-4 py-3 tabular-nums text-slate-700">{formatINR(c.monthlyIncome, true)}</td>
                    <td className="px-4 py-3 tabular-nums text-slate-700">{ratio}%</td>
                    <td className="px-4 py-3 text-slate-700">{c.recommendedProduct}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}

function RiskSummaryCard({ icon: Icon, label, value, color }: { icon: LucideIcon; label: string; value: number; color: string }) {
  return (
    <Card>
      <div className="flex items-center gap-4">
        <div className={`w-12 h-12 rounded-xl flex items-center justify-center shrink-0 ${color}`}>
          <Icon size={22} />
        </div>
        <div>
          <p className="text-2xl font-bold text-slate-900 tabular-nums">{value}</p>
          <p className="text-sm text-slate-500">{label} Customers</p>
        </div>
      </div>
    </Card>
  );
}

function AssessmentCheck({ icon: Icon, label, value, tone, detail }: { icon: LucideIcon; label: string; value: string; tone: "green" | "amber"; detail: string }) {
  return (
    <details className="group rounded-xl border border-slate-100 transition open:border-blue-100 open:bg-blue-50/30">
      <summary className="flex cursor-pointer items-center gap-3 p-3">
        <span className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg ${tone === "green" ? "bg-emerald-50 text-emerald-600" : "bg-amber-50 text-amber-600"}`}><Icon size={15} /></span>
        <div className="min-w-0">
          <p className="text-[10px] uppercase tracking-wide text-slate-400">{label}</p>
          <p className="mt-0.5 text-sm font-semibold text-slate-700">{value}</p>
        </div>
        <ChevronDown size={14} className="ml-auto shrink-0 text-slate-300 transition group-open:rotate-180" />
      </summary>
      <p className="px-3 pb-3 text-xs leading-relaxed text-slate-500">{detail}</p>
    </details>
  );
}

function DecisionButton({
  icon: Icon,
  label,
  onClick,
  tone = "default",
}: {
  icon: LucideIcon;
  label: string;
  onClick: () => void;
  tone?: "default" | "warning" | "success" | "primary";
}) {
  const classes = tone === "primary"
    ? "border-blue-600 bg-blue-600 text-white hover:bg-blue-700"
    : tone === "success"
      ? "border-emerald-200 bg-emerald-50 text-emerald-700 hover:bg-emerald-100"
      : tone === "warning"
        ? "border-amber-200 bg-amber-50 text-amber-700 hover:bg-amber-100"
        : "border-slate-200 bg-white text-slate-600 hover:bg-slate-50";
  return (
    <button onClick={onClick} className={`inline-flex items-center gap-2 rounded-lg border px-3 py-2 text-xs font-semibold transition ${classes}`}>
      <Icon size={14} /> {label}
    </button>
  );
}

function getDocumentChecklist(segment: string, status: string) {
  return [
    { name: "PAN & Aadhaar", complete: true },
    { name: "Bank statements · 6 months", complete: true },
    { name: segment === "Salaried" ? "Salary slips · 3 months" : "Income tax returns · 2 years", complete: status !== "Documents Pending" },
    { name: "Address verification", complete: true },
    { name: "Product-specific supporting document", complete: status === "Recommended" || status === "Approved" },
  ];
}

function getApprovalMatrix(amount: number): string[] {
  if (amount <= 1_000_000) return ["Branch Credit Manager", "Operations Verification"];
  if (amount <= 5_000_000) return ["Branch Credit Manager", "Regional Credit Manager", "Operations Verification"];
  return ["Branch Credit Manager", "Regional Credit Committee", "Zonal Credit Head", "Operations Verification"];
}
