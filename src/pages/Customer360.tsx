import { useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { customers } from "../data/customers";
import type { Customer } from "../types";
import { Card, CardHeader } from "../components/common/Card";
import { Badge } from "../components/common/Badge";
import { riskTone } from "../utils/badgeTone";
import { formatINR, formatDate, initials } from "../utils/format";
import { SignalEngine } from "../components/signature/SignalEngine";
import { FinancialDNACard } from "../components/signature/FinancialDNA";
import { FinancialTwinCard } from "../components/signature/FinancialTwin";
import { CustomerJourneyTimeline } from "../components/signature/CustomerJourneyTimeline";
import { BorrowerPersonaCard } from "../components/signature/BorrowerPersona";
import { WhatIfSimulator } from "../components/signature/WhatIfSimulator";
import { ExplainableInsights } from "../components/signature/ExplainableInsights";
import { useBankingPlatform } from "../hooks/useBankingPlatform";
import { WORKFLOW_STAGES } from "../state/BankingPlatformContext";
import { downloadSimplePdf } from "../utils/pdf";
import {
  BriefcaseBusiness,
  Building2,
  CheckCircle2,
  ChevronRight,
  Clock3,
  HeartHandshake,
  History,
  Mail,
  MapPin,
  MessageSquare,
  Download,
  Phone,
  PlusCircle,
  Target,
  TrendingUp,
  UsersRound,
  WalletCards,
  Zap,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

export default function Customer360() {
  const navigate = useNavigate();
  const [params, setParams] = useSearchParams();
  const selectedId = params.get("id") ?? customers[0].id;
  const customer = customers.find((c) => c.id === selectedId) ?? customers[0];
  const [noteDraft, setNoteDraft] = useState("");
  const [localNotes, setLocalNotes] = useState(customer.notes);
  const { workflows, events, lrsByCustomer, recordCustomerAction } = useBankingPlatform();
  const workflow = workflows[customer.id];
  const customerEvents = events.filter((event) => event.customerId === customer.id).slice(0, 5);
  const currentLrs = lrsByCustomer[customer.id] ?? customer.lri;
  const relationshipScore = Math.min(98, 58 + customer.relationshipYears * 4 + (customer.relationshipValue === "High" ? 14 : customer.relationshipValue === "Medium" ? 7 : 2));
  const lifetimeValue = Math.round(customer.financialTwin.netWorth * 0.025 + customer.recommendedAmount * 0.035);
  const financialGoals = getFinancialGoals(customer);
  const productHoldings = ["Savings Account", "Mobile Banking", ...customer.loanHistory.map((loan) => loan.product)];
  const crossSellProducts = getCrossSellProducts(customer);

  function selectCustomer(id: string) {
    setParams({ id });
    setLocalNotes(customers.find((c) => c.id === id)?.notes ?? []);
    setNoteDraft("");
  }

  function downloadProfile() {
    downloadSimplePdf(`${customer.name.toLowerCase().replaceAll(" ", "-")}-profile.pdf`, `FinSight Customer Profile — ${customer.name}`, [
      `Segment: ${customer.segment} · Persona: ${customer.persona}`,
      `Relationship Manager: ${customer.relationshipManager} · Branch: ${customer.branch}`,
      `Phone: ${customer.phone} · Email: ${customer.email}`,
      `Live LRS: ${currentLrs}/100 · Credit Score: ${customer.creditScore}`,
      `Monthly Income: INR ${customer.monthlyIncome.toLocaleString("en-IN")}`,
      `Current EMI: INR ${customer.currentEMI.toLocaleString("en-IN")} · Disposable: INR ${customer.disposableIncome.toLocaleString("en-IN")}`,
      `Recommended: ${customer.recommendedProduct} · INR ${customer.recommendedAmount.toLocaleString("en-IN")}`,
      `Recommendation Confidence: ${customer.recommendationConfidence}% (${customer.evidenceStrength} evidence)`,
      "",
      "Next Best Action:",
      customer.nextBestAction.headline,
      customer.nextBestAction.reason,
    ]);
    recordCustomerAction(customer.id, "Customer profile downloaded");
  }

  function addNote() {
    if (!noteDraft.trim()) return;
    setLocalNotes((n) => [{ id: `local-${Date.now()}`, text: noteDraft, date: "2026-07-08", author: "Sarah Thomas" }, ...n]);
    recordCustomerAction(customer.id, "RM note added");
    setNoteDraft("");
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 tracking-tight">Customer 360</h1>
          <p className="text-slate-500 text-sm mt-1">Complete financial and behavioural profile.</p>
        </div>
        <button
          onClick={downloadProfile}
          className="inline-flex items-center gap-2 self-start rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm font-medium text-slate-600 shadow-sm transition hover:bg-slate-50"
        >
          <Download size={15} /> Download profile
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-[280px_1fr] gap-6">
        {/* Customer list */}
        <Card padded={false} className="p-3 h-fit lg:sticky lg:top-20">
          <p className="px-2 pb-2 text-xs font-semibold uppercase tracking-wide text-slate-400">Customers ({customers.length})</p>
          <div className="max-h-[70vh] overflow-y-auto space-y-1">
            {customers.map((c) => (
              <button
                key={c.id}
                onClick={() => selectCustomer(c.id)}
                className={`w-full flex items-center gap-2.5 px-2.5 py-2 rounded-lg text-left transition ${
                  c.id === customer.id ? "bg-blue-50 ring-1 ring-inset ring-blue-200" : "hover:bg-slate-50"
                }`}
              >
                <span className="w-8 h-8 rounded-full flex items-center justify-center text-[11px] font-semibold text-white shrink-0" style={{ background: c.avatarColor }}>
                  {initials(c.name)}
                </span>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-slate-800 truncate">{c.name}</p>
                  <p className="text-xs text-slate-400 truncate">{c.city} · LRS {lrsByCustomer[c.id] ?? c.lri}</p>
                </div>
                <ChevronRight size={14} className="text-slate-300 shrink-0" />
              </button>
            ))}
          </div>
        </Card>

        {/* Profile */}
        <div className="space-y-6 min-w-0">
          <Card>
            <div className="flex flex-col sm:flex-row sm:items-center gap-5 sm:gap-6">
              <span className="w-16 h-16 rounded-2xl flex items-center justify-center text-xl font-bold text-white shrink-0" style={{ background: customer.avatarColor }}>
                {initials(customer.name)}
              </span>
              <div className="flex-1 min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <h2 className="text-xl font-bold text-slate-900">{customer.name}</h2>
                  <Badge tone={riskTone(customer.riskCategory)}>{customer.riskCategory}</Badge>
                  <Badge tone="blue">{customer.relationshipValue} Value</Badge>
                </div>
                <p className="text-sm text-slate-500 mt-1">{customer.occupation} · {customer.segment} · Age {customer.age}</p>
                <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 mt-2.5 text-xs text-slate-500">
                  <a href={`tel:${customer.phone}`} className="flex items-center gap-1.5 transition hover:text-blue-600"><Phone size={12} /> {customer.phone}</a>
                  <a href={`mailto:${customer.email}`} className="flex items-center gap-1.5 transition hover:text-blue-600"><Mail size={12} /> {customer.email}</a>
                  <span className="flex items-center gap-1.5"><MapPin size={12} /> {customer.city}</span>
                  <span className="flex items-center gap-1.5"><Building2 size={12} /> {customer.branch}</span>
                </div>
              </div>
              <div className="flex sm:flex-col gap-3 sm:gap-1 sm:text-right shrink-0">
                <div>
                  <p className="text-xs text-slate-400">Relationship</p>
                  <p className="text-sm font-semibold text-slate-800">{customer.relationshipYears} years</p>
                </div>
                <div>
                  <p className="text-xs text-slate-400">RM</p>
                  <p className="text-sm font-semibold text-slate-800">{customer.relationshipManager}</p>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3 mt-6 pt-6 border-t border-slate-100 sm:grid-cols-5">
              <Metric label="Monthly Income" value={formatINR(customer.monthlyIncome, true)} />
              <Metric label="Current EMI" value={formatINR(customer.currentEMI, true)} />
              <Metric label="Disposable Income" value={formatINR(customer.disposableIncome, true)} />
              <Metric label="Credit Score" value={customer.creditScore.toString()} />
              <Metric label="Live LRS" value={`${currentLrs}/100`} />
            </div>
          </Card>

          <div className="grid grid-cols-1 gap-6 xl:grid-cols-3">
            <Card>
              <CardHeader title="Relationship Intelligence" subtitle="Live value and engagement indicators" />
              <div className="grid grid-cols-2 gap-3">
                <IntelligenceMetric icon={HeartHandshake} label="Customer Lifetime Value" value={formatINR(lifetimeValue, true)} />
                <IntelligenceMetric icon={TrendingUp} label="Relationship Score" value={`${relationshipScore}/100`} />
                <IntelligenceMetric icon={WalletCards} label="Net Worth" value={formatINR(customer.financialTwin.netWorth, true)} />
                <IntelligenceMetric icon={BriefcaseBusiness} label="Product Holdings" value={productHoldings.length.toString()} />
              </div>
              <div className="mt-4 rounded-xl bg-blue-50 p-3.5">
                <p className="text-[11px] font-semibold uppercase tracking-wide text-blue-600">AI Summary</p>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                  {customer.name} is a {customer.persona.toLowerCase()} with {customer.evidenceStrength.toLowerCase()} evidence,
                  {" "}{customer.riskCategory.toLowerCase()}, and a {currentLrs}% readiness score. Prioritise {customer.recommendedProduct.toLowerCase()} outreach during {customer.nextBestAction.suggestedContactWindow}.
                </p>
              </div>
            </Card>

            <Card>
              <CardHeader title="Relationship Profile" subtitle="Goals, household, and contact preferences" />
              <ProfileRow icon={Target} label="Financial Goals" value={financialGoals.join(" · ")} />
              <ProfileRow icon={UsersRound} label="Family Profile" value={customer.age < 32 ? "Young household · 2 members" : customer.age < 45 ? "Growing family · 3 members" : "Established household · 4 members"} />
              <ProfileRow icon={Building2} label="Preferred Branch" value={customer.branch} />
              <ProfileRow icon={Clock3} label="Preferred Contact Time" value={customer.nextBestAction.suggestedContactWindow} />
              <div className="mt-4 border-t border-slate-100 pt-4">
                <p className="text-[11px] font-semibold uppercase tracking-wide text-slate-400">Product Holdings</p>
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {[...new Set(productHoldings)].map((product) => <Badge key={product} tone="slate">{product}</Badge>)}
                </div>
              </div>
            </Card>

            <Card>
              <CardHeader title="Connected Banking Workflow" subtitle="One status shared across every module" />
              <div className="flex items-center justify-between gap-3">
                <div>
                  <p className="text-[11px] uppercase tracking-wide text-slate-400">Current stage</p>
                  <p className="mt-1 text-base font-bold text-slate-900">{workflow?.currentStage ?? "Opportunity Identified"}</p>
                  <p className="mt-1 text-xs text-slate-500">Owner: {workflow?.owner ?? customer.relationshipManager}</p>
                </div>
                <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-lg font-bold text-blue-700">
                  {(workflow ? WORKFLOW_STAGES.indexOf(workflow.currentStage) : 0) + 1}
                </span>
              </div>
              <div className="mt-4 h-2 overflow-hidden rounded-full bg-slate-100">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-blue-600 to-teal-500 transition-all"
                  style={{ width: `${(((workflow ? WORKFLOW_STAGES.indexOf(workflow.currentStage) : 0) + 1) / WORKFLOW_STAGES.length) * 100}%` }}
                />
              </div>
              <div className="mt-4 space-y-2">
                {workflow?.steps.filter((step) => step.status !== "Pending").slice(-3).map((step) => (
                  <div key={step.stage} className="flex items-center justify-between rounded-lg bg-slate-50 px-3 py-2 text-xs">
                    <span className="font-medium text-slate-600">{step.stage}</span>
                    <Badge tone={step.status === "Completed" ? "green" : "blue"}>{step.status}</Badge>
                  </div>
                ))}
              </div>
            </Card>
          </div>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            <Card>
              <CardHeader title="Interaction & Communication History" subtitle="Calls, offers, events, and RM activity" />
              <div className="space-y-2">
                {customerEvents.map((event) => (
                  <div key={event.id} className="flex gap-3 rounded-xl border border-slate-100 p-3">
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-blue-600"><MessageSquare size={14} /></span>
                    <div className="min-w-0">
                      <p className="text-sm font-semibold text-slate-800">{event.title}</p>
                      <p className="mt-0.5 text-xs leading-relaxed text-slate-500">{event.description}</p>
                      <p className="mt-1 text-[10px] text-slate-400">{formatDate(event.createdAt)} · {event.affectedModules.slice(0, 2).join(", ")}</p>
                    </div>
                  </div>
                ))}
                {customerEvents.length === 0 && <p className="rounded-xl bg-slate-50 p-4 text-sm text-slate-400">No recent interactions recorded.</p>}
              </div>
            </Card>

            <Card>
              <CardHeader title="Past Loan Timeline & Cross-sell" subtitle="Relationship history and next product opportunities" />
              <div className="space-y-2">
                {customer.loanHistory.map((loan) => (
                  <div key={`${loan.product}-${loan.startDate}`} className="flex items-center gap-3 rounded-xl border border-slate-100 p-3">
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-slate-100 text-slate-500"><History size={14} /></span>
                    <div className="flex-1">
                      <p className="text-sm font-semibold text-slate-800">{loan.product}</p>
                      <p className="text-xs text-slate-400">{formatDate(loan.startDate)} · EMI {formatINR(loan.emi)}</p>
                    </div>
                    <Badge tone={loan.status === "Active" ? "blue" : loan.status === "Closed" || loan.status === "Prepaid" ? "green" : "red"}>{loan.status}</Badge>
                  </div>
                ))}
                {customer.loanHistory.length === 0 && <p className="rounded-xl bg-slate-50 p-4 text-sm text-slate-400">No previous lending relationship.</p>}
              </div>
              <div className="mt-4 border-t border-slate-100 pt-4">
                <p className="text-[11px] font-semibold uppercase tracking-wide text-slate-400">Cross-sell Opportunities</p>
                <div className="mt-2 flex flex-wrap gap-2">
                  {crossSellProducts.map((product) => (
                    <button
                      key={product}
                      onClick={() => recordCustomerAction(customer.id, `Cross-sell ${product}`)}
                      className="rounded-lg border border-blue-100 bg-blue-50 px-2.5 py-1.5 text-xs font-semibold text-blue-700 transition hover:bg-blue-100"
                    >
                      {product}
                    </button>
                  ))}
                </div>
              </div>
            </Card>
          </div>

          {/* Signal Engine + Recommendation */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card className="flex flex-col items-center justify-center">
              <CardHeader title="Signal Engine™" subtitle="Composite lending-readiness signal" />
              <SignalEngine scores={customer.scores} size={230} />
            </Card>

            <Card>
              <CardHeader title="Recommendation Confidence" subtitle="How strongly the evidence supports this offer" />
              <div className="flex items-center gap-5 mb-4">
                <div>
                  <p className="text-4xl font-bold text-blue-600 tabular-nums">{customer.recommendationConfidence}%</p>
                  <Badge tone={customer.evidenceStrength === "Strong" ? "green" : customer.evidenceStrength === "Moderate" ? "amber" : "slate"} className="mt-2">
                    Evidence: {customer.evidenceStrength}
                  </Badge>
                </div>
                <div className="flex-1 border-l border-slate-100 pl-5">
                  <p className="text-sm text-slate-600">Recommended</p>
                  <p className="text-base font-bold text-slate-900">{customer.recommendedProduct}</p>
                  <p className="text-sm text-slate-500">{formatINR(customer.recommendedAmount, true)}</p>
                </div>
              </div>
              <p className="text-xs font-semibold text-slate-500 uppercase tracking-wide mb-2">Reasons</p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
                {customer.evidence.map((e) => (
                  <div key={e.label} className="flex items-center gap-1.5 text-sm text-slate-600">
                    <CheckCircle2 size={14} className="text-emerald-600 shrink-0" /> {e.label}
                  </div>
                ))}
              </div>
            </Card>
          </div>

          {/* Next Best Action */}
          <Card className="bg-gradient-to-br from-blue-600 to-teal-600 border-0">
            <div className="text-white">
              <p className="text-xs font-semibold uppercase tracking-wide text-white/75 mb-2">Next Best Action</p>
              <p className="text-xl font-bold">{customer.nextBestAction.headline}</p>
              <div className="flex flex-wrap gap-x-6 gap-y-1 mt-2 text-sm text-white/90">
                {customer.nextBestAction.bullets.map((b) => (
                  <span key={b} className="flex items-center gap-1.5"><CheckCircle2 size={14} /> {b}</span>
                ))}
                <span className="flex items-center gap-1.5"><CheckCircle2 size={14} /> Best window: {customer.nextBestAction.suggestedContactWindow}</span>
              </div>
              <p className="text-sm text-white/80 mt-3 border-t border-white/20 pt-3">{customer.nextBestAction.reason}</p>
              <button
                onClick={() => navigate(`/next-best-action?customer=${customer.id}`)}
                className="mt-4 inline-flex items-center gap-2 rounded-lg bg-white px-3.5 py-2 text-sm font-semibold text-blue-700 transition hover:bg-blue-50"
              >
                <Zap size={15} /> Open Next Best Action Engine
              </button>
            </div>
          </Card>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <FinancialDNACard dna={customer.financialDNA} />
            <BorrowerPersonaCard
              persona={customer.persona}
              confidence={customer.personaConfidence}
              characteristics={customer.personaCharacteristics}
              suggestedLoan={customer.recommendedProduct}
              reasoning={customer.personaReasoning}
            />
          </div>

          <FinancialTwinCard twin={customer.financialTwin} />

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <CustomerJourneyTimeline events={customer.timeline} />
            <ExplainableInsights customer={customer} />
          </div>

          <WhatIfSimulator customer={customer} />

          {/* Relationship Insights */}
          <Card>
            <CardHeader title="Relationship Insights" subtitle="Human-readable signals from the customer's history" />
            <div className="space-y-2">
              {customer.relationshipInsights.map((i) => (
                <div key={i.id} className="flex items-start gap-2.5 text-sm text-slate-600 p-2.5 rounded-lg bg-slate-50">
                  <span className="w-1.5 h-1.5 rounded-full bg-blue-500 mt-1.5 shrink-0" />
                  {i.text}
                </div>
              ))}
            </div>
          </Card>

          {/* RM Notes */}
          <Card>
            <CardHeader title="Relationship Manager Notes" subtitle="Private notes visible to your team" />
            <div className="flex gap-2 mb-4">
              <input
                value={noteDraft}
                onChange={(e) => setNoteDraft(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && addNote()}
                placeholder="Add a note about this customer…"
                className="flex-1 px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/30 focus:border-blue-400"
              />
              <button onClick={addNote} className="flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-blue-600 text-white text-sm font-medium hover:bg-blue-700 transition shrink-0">
                <PlusCircle size={15} /> Add
              </button>
            </div>
            <div className="space-y-2.5">
              {localNotes.map((n) => (
                <div key={n.id} className="p-3 rounded-xl border border-slate-100">
                  <p className="text-sm text-slate-700">"{n.text}"</p>
                  <p className="text-xs text-slate-400 mt-1.5">{n.author} · {formatDate(n.date)}</p>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}

function Metric({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <p className="text-xs text-slate-400">{label}</p>
      <p className="text-base font-bold text-slate-900 tabular-nums mt-0.5">{value}</p>
    </div>
  );
}

function IntelligenceMetric({ icon: Icon, label, value }: { icon: LucideIcon; label: string; value: string }) {
  return (
    <div className="rounded-xl border border-slate-100 p-3">
      <Icon size={15} className="text-blue-600" />
      <p className="mt-2 text-[10px] uppercase tracking-wide text-slate-400">{label}</p>
      <p className="mt-1 text-sm font-bold text-slate-900">{value}</p>
    </div>
  );
}

function ProfileRow({ icon: Icon, label, value }: { icon: LucideIcon; label: string; value: string }) {
  return (
    <div className="flex gap-3 border-b border-slate-50 py-2.5 last:border-0">
      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-slate-50 text-slate-500"><Icon size={14} /></span>
      <div>
        <p className="text-[10px] uppercase tracking-wide text-slate-400">{label}</p>
        <p className="mt-0.5 text-sm font-medium text-slate-700">{value}</p>
      </div>
    </div>
  );
}

function getFinancialGoals(customer: Customer): string[] {
  if (customer.persona === "Dream Home Buyer") return ["Purchase a home", "Build emergency savings"];
  if (customer.persona === "Education Planner") return ["Fund higher education", "Protect family cash flow"];
  if (customer.persona === "Vehicle Upgrader") return ["Upgrade vehicle", "Preserve monthly liquidity"];
  if (customer.persona === "Business Growth Seeker") return ["Expand working capital", "Acquire business assets"];
  return ["Grow investments", "Optimise borrowing costs"];
}

function getCrossSellProducts(customer: Customer): string[] {
  const products = ["Credit Card", "Loan Protection Insurance", "Recurring Deposit", "Wealth Advisory"];
  if (customer.recommendedProduct === "Home Loan") return ["Home Insurance", "Credit Card", "Recurring Deposit"];
  if (customer.recommendedProduct === "Education Loan") return ["Forex Card", "Travel Insurance", "Savings Plan"];
  if (customer.recommendedProduct === "Business Loan") return ["Current Account", "POS Finance", "Key-person Insurance"];
  return products.slice(0, 3);
}
