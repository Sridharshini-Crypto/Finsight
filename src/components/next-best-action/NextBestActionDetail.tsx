import { useState } from "react";
import { motion } from "framer-motion";
import {
  BadgeIndianRupee,
  Building2,
  CalendarDays,
  CheckCircle2,
  Clock3,
  CreditCard,
  FileText,
  GraduationCap,
  Home,
  Mail,
  MessageCircle,
  Phone,
  ShieldCheck,
  ShieldAlert,
  Sparkles,
  TrendingUp,
  UserRoundCheck,
  Car,
  XCircle,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { Card, CardHeader } from "../common/Card";
import { Badge } from "../common/Badge";
import { ScoreRing } from "../common/ProgressBar";
import { OfferPreview } from "./OfferPreview";
import { formatINR } from "../../utils/format";
import type {
  ActionStatus,
  NextBestActionRecord,
  RecommendationIcon,
} from "../../data/nextBestActions";
import type { OfferWorkflowStatus } from "../../state/BankingPlatformContext";

const recommendationIcons: Record<RecommendationIcon, LucideIcon> = {
  phone: Phone,
  email: Mail,
  message: MessageCircle,
  branch: Building2,
  proposal: FileText,
  calendar: CalendarDays,
  card: CreditCard,
  insurance: ShieldCheck,
  home: Home,
  vehicle: Car,
  education: GraduationCap,
};

const responseOptions: { label: string; status: ActionStatus }[] = [
  { label: "Offer Sent", status: "Offer Sent" },
  { label: "Viewed", status: "Viewed" },
  { label: "Accepted", status: "Accepted" },
  { label: "Rejected", status: "Rejected" },
  { label: "Pending", status: "Recommended" },
  { label: "Follow Up Required", status: "Follow-up Due" },
];

export function NextBestActionDetail({
  record,
  status,
  offerStatus,
  onStatusChange,
  onOfferStatusChange,
  onQuickAction,
  onNotify,
  onActivity,
}: {
  record: NextBestActionRecord;
  status: ActionStatus;
  offerStatus: OfferWorkflowStatus;
  onStatusChange: (status: ActionStatus) => void;
  onOfferStatusChange: (status: OfferWorkflowStatus) => void;
  onQuickAction: (action: string) => void;
  onNotify: (title: string, description?: string) => void;
  onActivity: (description: string) => void;
}) {
  const [expandedRecommendation, setExpandedRecommendation] = useState(record.recommendations[0]?.action ?? "");
  const [selectedTimelineStep, setSelectedTimelineStep] = useState(record.timeline.length - 1);

  const followUp = getFollowUp(status, record);

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 gap-6 xl:grid-cols-[1.15fr_0.85fr]">
        <Card className="relative overflow-hidden border-blue-200">
          <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-blue-600 to-teal-500" />
          <div className="flex flex-col gap-5 sm:flex-row sm:items-start sm:justify-between">
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-xs font-semibold uppercase tracking-[0.16em] text-blue-600">Next Best Action</span>
                <Badge tone={record.priority === "Critical" ? "red" : record.priority === "High" ? "amber" : "blue"}>
                  {record.priority} Priority
                </Badge>
              </div>
              <h2 className="mt-2 text-2xl font-bold tracking-tight text-slate-900">{record.actionInstruction}</h2>
              <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-600">
                {record.customer.nextBestAction.reason}
              </p>
            </div>
            <ScoreRing value={record.conversionProbability} size={88} stroke={8} color="#2563EB" label="Expected conversion" />
          </div>

          <div className="mt-6 grid grid-cols-2 gap-3 border-t border-slate-100 pt-5 sm:grid-cols-4">
            <ImpactMetric icon={TrendingUp} label="Conversion" value={`${record.conversionProbability}%`} />
            <ImpactMetric icon={BadgeIndianRupee} label="Business Impact" value={formatINR(record.customer.recommendedAmount, true)} />
            <ImpactMetric icon={Sparkles} label="Estimated Revenue" value={formatINR(record.expectedRevenue, true)} />
            <ImpactMetric icon={Clock3} label="Deadline" value={record.deadline} />
          </div>

          <div className="mt-5 flex flex-wrap gap-2">
            <button
              onClick={() => onQuickAction(record.action)}
              className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-700"
            >
              <Phone size={15} /> Take Recommended Action
            </button>
            <button
              onClick={() => onQuickAction("Generate Proposal")}
              className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
            >
              <FileText size={15} /> Generate Proposal
            </button>
            <button
              onClick={() => onQuickAction("Escalate")}
              className="inline-flex items-center gap-2 rounded-xl border border-amber-200 bg-amber-50 px-4 py-2.5 text-sm font-semibold text-amber-700 transition hover:bg-amber-100"
            >
              <ShieldAlert size={15} /> Escalate
            </button>
            <button
              onClick={() => onQuickAction("Dismiss")}
              className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-500 transition hover:bg-slate-50"
            >
              <XCircle size={15} /> Dismiss
            </button>
          </div>
        </Card>

        <Card>
          <CardHeader title="Why this recommendation?" subtitle="Explainable AI evidence and decision factors" />
          <div className="space-y-2">
            {record.reasons.map((reason, index) => (
              <motion.div
                key={reason}
                initial={{ opacity: 0, x: -8 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.05 }}
                className="flex items-center gap-2.5 rounded-lg bg-slate-50 px-3 py-2"
              >
                <CheckCircle2 size={15} className="shrink-0 text-emerald-600" />
                <span className="text-sm text-slate-600">{reason}</span>
              </motion.div>
            ))}
          </div>
          <div className="mt-5 grid grid-cols-3 gap-2 border-t border-slate-100 pt-4">
            <Signal label="Confidence" value={`${record.customer.recommendationConfidence}%`} tone="text-blue-700 bg-blue-50" />
            <Signal label="Risk" value={record.customer.riskCategory.replace(" Risk", "")} tone={record.customer.riskCategory === "Low Risk" ? "text-emerald-700 bg-emerald-50" : "text-amber-700 bg-amber-50"} />
            <Signal label="Urgency" value={record.urgency} tone={record.urgency === "High" ? "text-red-700 bg-red-50" : "text-amber-700 bg-amber-50"} />
          </div>
        </Card>
      </div>

      <Card>
        <CardHeader title="Action Timeline" subtitle="Signals, AI decisions, and relationship-manager workflow" />
        <div className="overflow-x-auto pb-2">
          <div className="flex min-w-[900px] items-start">
            {record.timeline.map((step, index) => {
              const active = selectedTimelineStep === index;
              const completed = index < record.timeline.length - 1;
              return (
                <button
                  key={`${record.customer.id}-${step}`}
                  onClick={() => setSelectedTimelineStep(index)}
                  className="group relative flex flex-1 flex-col items-center px-1 text-center"
                >
                  {index < record.timeline.length - 1 && (
                    <span className={`absolute left-1/2 top-4 h-0.5 w-full ${completed ? "bg-blue-200" : "bg-slate-200"}`} />
                  )}
                  <span className={`relative z-10 flex h-8 w-8 items-center justify-center rounded-full border-2 transition ${active ? "border-blue-600 bg-blue-600 text-white ring-4 ring-blue-100" : completed ? "border-blue-200 bg-blue-50 text-blue-600" : "border-slate-200 bg-white text-slate-400"}`}>
                    {completed ? <CheckCircle2 size={15} /> : <Clock3 size={14} />}
                  </span>
                  <span className={`mt-2.5 max-w-[110px] text-[11px] font-medium leading-tight ${active ? "text-blue-700" : "text-slate-500"}`}>{step}</span>
                </button>
              );
            })}
          </div>
        </div>
        <motion.div
          key={`${record.customer.id}-${selectedTimelineStep}`}
          initial={{ opacity: 0, y: 4 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-4 rounded-xl border border-blue-100 bg-blue-50/50 px-4 py-3 text-sm text-slate-600"
        >
          <span className="font-semibold text-blue-700">Timeline intelligence:</span>{" "}
          {getTimelineDescription(record.timeline[selectedTimelineStep], record)}
        </motion.div>
      </Card>

      <div className="grid grid-cols-1 gap-6 xl:grid-cols-[1.15fr_0.85fr]">
        <Card>
          <CardHeader title="Action Recommendations" subtitle="Select an engagement strategy to see why it fits" />
          <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
            {record.recommendations.map((recommendation) => {
              const Icon = recommendationIcons[recommendation.icon];
              const expanded = expandedRecommendation === recommendation.action;
              return (
                <button
                  key={recommendation.action}
                  onClick={() => setExpandedRecommendation(expanded ? "" : recommendation.action)}
                  className={`rounded-xl border p-3.5 text-left transition ${expanded ? "border-blue-200 bg-blue-50/50 shadow-sm" : "border-slate-100 hover:border-blue-200 hover:bg-slate-50"}`}
                >
                  <div className="flex items-center gap-3">
                    <span className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg ${expanded ? "bg-blue-600 text-white" : "bg-slate-100 text-slate-500"}`}>
                      <Icon size={17} />
                    </span>
                    <span className="text-sm font-semibold text-slate-800">{recommendation.action}</span>
                  </div>
                  {expanded && (
                    <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }}>
                      <p className="mt-3 border-t border-blue-100 pt-3 text-xs leading-relaxed text-slate-600">
                        <span className="font-semibold text-slate-700">Why: </span>{recommendation.reason}
                      </p>
                      <span
                        onClick={(event) => {
                          event.stopPropagation();
                          onQuickAction(recommendation.action);
                        }}
                        className="mt-3 inline-flex rounded-lg bg-white px-2.5 py-1.5 text-xs font-semibold text-blue-700 ring-1 ring-inset ring-blue-200"
                      >
                        Use this action
                      </span>
                    </motion.div>
                  )}
                </button>
              );
            })}
          </div>
        </Card>

        <div className="space-y-6">
          <Card>
            <CardHeader title="Customer Response" subtitle="Track engagement and trigger the correct workflow" />
            <div className="grid grid-cols-2 gap-2">
              {responseOptions.map((option) => (
                <button
                  key={option.label}
                  onClick={() => {
                    onStatusChange(option.status);
                    onActivity(`${record.customer.name} marked as ${option.label}`);
                    onNotify("Response updated", `${record.customer.name}: ${option.label}`);
                  }}
                  className={`rounded-lg border px-3 py-2 text-xs font-medium transition ${status === option.status ? "border-blue-600 bg-blue-600 text-white" : "border-slate-200 text-slate-600 hover:border-blue-300"}`}
                >
                  {option.label}
                </button>
              ))}
            </div>
          </Card>

          <Card className="border-teal-200 bg-teal-50/30">
            <div className="flex items-start gap-3">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-teal-100 text-teal-700">
                <UserRoundCheck size={19} />
              </span>
              <div>
                <p className="text-xs font-semibold uppercase tracking-wide text-teal-700">Follow-up Engine</p>
                <h3 className="mt-1 text-base font-bold text-slate-900">{followUp.title}</h3>
                <p className="mt-1 text-sm leading-relaxed text-slate-600">{followUp.description}</p>
                <button
                  onClick={() => onQuickAction(followUp.action)}
                  className="mt-3 inline-flex items-center gap-1.5 rounded-lg bg-teal-700 px-3 py-2 text-xs font-semibold text-white transition hover:bg-teal-800"
                >
                  {followUp.action}
                </button>
              </div>
            </div>
          </Card>
        </div>
      </div>

      <OfferPreview
        record={record}
        offerStatus={offerStatus}
        onOfferStatusChange={onOfferStatusChange}
        onNotify={onNotify}
        onActivity={onActivity}
      />
    </div>
  );
}

function ImpactMetric({ icon: Icon, label, value }: { icon: LucideIcon; label: string; value: string }) {
  return (
    <div className="flex items-start gap-2.5">
      <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-slate-100 text-slate-500">
        <Icon size={15} />
      </span>
      <div className="min-w-0">
        <p className="text-[11px] text-slate-400">{label}</p>
        <p className="mt-0.5 truncate text-sm font-bold text-slate-900">{value}</p>
      </div>
    </div>
  );
}

function Signal({ label, value, tone }: { label: string; value: string; tone: string }) {
  return (
    <div className={`rounded-lg px-2.5 py-2 text-center ${tone}`}>
      <p className="text-[10px] uppercase tracking-wide opacity-70">{label}</p>
      <p className="mt-0.5 text-sm font-bold">{value}</p>
    </div>
  );
}

function getTimelineDescription(step: string, record: NextBestActionRecord): string {
  if (step.includes("Awaiting")) return `${record.customer.relationshipManager} should complete the recommended outreach before ${record.deadline}.`;
  if (step.includes("Offer Generated")) return `FinSight generated a ${formatINR(record.customer.recommendedAmount, true)} ${record.customer.recommendedProduct} offer.`;
  if (step.includes("LRS")) return `The latest signals moved lending readiness to ${record.customer.lri}/100.`;
  if (step.includes("Financial Twin")) return "Income, expenses, liabilities, and future cash flow were recalculated.";
  return `${step} was verified as a relevant customer-life or financial signal.`;
}

function getFollowUp(status: ActionStatus, record: NextBestActionRecord) {
  if (status === "Accepted") {
    return {
      title: "Move to underwriting",
      description: "The customer accepted the offer. Start KYC, document, AML, fraud, and credit checks.",
      action: "Open Underwriting",
    };
  }
  if (status === "Rejected") {
    return {
      title: "Generate an alternate offer",
      description: "Ask AI to optimise the amount, tenure, or pricing based on the rejection reason.",
      action: "Ask AI for Alternate Offer",
    };
  }
  if (status === "Follow-up Due") {
    return {
      title: "Follow up today",
      description: `No response has been recorded. Contact ${record.customer.name} during ${record.customer.nextBestAction.suggestedContactWindow}.`,
      action: "Schedule Follow-up",
    };
  }
  if (status === "Offer Sent" || status === "Viewed") {
    return {
      title: "Monitor for seven days",
      description: "If the customer does not respond, create a reminder and send a softer relationship-led message.",
      action: "Schedule 7-day Follow-up",
    };
  }
  return {
    title: "Complete the recommended action",
    description: `${record.actionInstruction} FinSight will learn from the recorded customer outcome.`,
    action: record.action,
  };
}
