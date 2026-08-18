import { motion } from "framer-motion";
import { AlertTriangle, ArrowRight, Clock, FileCheck2, IndianRupee, Phone, Sparkles, TrendingUp } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { useNavigate } from "react-router-dom";
import type { Customer } from "../../types";
import { buildNextBestActionRecords } from "../../data/nextBestActions";
import { useBankingPlatform } from "../../hooks/useBankingPlatform";
import { useAssistantControl } from "../../hooks/useAssistantControl";
import { formatINR } from "../../utils/format";

export function MorningBrief({ customers }: { customers: Customer[] }) {
  const navigate = useNavigate();
  const { openAssistant } = useAssistantControl();
  const { actionStatuses, offerStatuses, lrsByCustomer, events } = useBankingPlatform();
  const records = buildNextBestActionRecords(customers);
  const estRevenue = records.reduce((sum, record) => sum + record.expectedRevenue, 0);
  const followUps = Object.values(actionStatuses).filter((status) => status === "Follow-up Due").length;
  const increasedOvernight = new Set(events.filter((event) => event.type === "LRS recalculated").map((event) => event.customerId)).size;
  const highRisk = customers.filter((customer) => customer.riskCategory === "Elevated Risk").length;
  const offersReady = Object.values(offerStatuses).filter((status) => status === "Draft" || status === "Approved").length;
  const recommended = records.find((record) => record.customer.name === "Raj Kumar")
    ?? [...records].sort((a, b) => (lrsByCustomer[b.customer.id] ?? b.customer.lri) - (lrsByCustomer[a.customer.id] ?? a.customer.lri))[0];

  const hour = new Date().getHours();
  const greeting = hour < 12 ? "Good Morning" : hour < 17 ? "Good Afternoon" : "Good Evening";

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="rounded-2xl bg-gradient-to-br from-blue-600 via-blue-600 to-teal-600 text-white p-6 sm:p-7 relative overflow-hidden"
    >
      <div className="absolute -right-10 -top-10 w-56 h-56 rounded-full bg-white/5" />
      <div className="absolute -right-4 bottom-0 w-40 h-40 rounded-full bg-white/5" />

      <div className="relative">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
          <div>
            <div className="flex items-center gap-2">
              <p className="text-2xl font-bold tracking-tight">{greeting}, Sarah.</p>
              <span className="inline-flex items-center gap-1 rounded-full bg-white/10 px-2 py-1 text-[10px] font-semibold text-white/90">
                <Sparkles size={11} /> AI Briefing
              </span>
            </div>
            <p className="text-white/80 text-sm mt-1">FinSight analysed portfolio changes, customer signals, and active workflows.</p>
          </div>
          <span className="inline-flex items-center gap-1.5 text-xs text-white/75">
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-300" /> Updated from live events
          </span>
        </div>

        <div className="grid grid-cols-2 gap-4 mt-6 lg:grid-cols-5">
          <BriefStat icon={IndianRupee} label="Lending Opportunity" value={formatINR(customers.reduce((sum, customer) => sum + customer.recommendedAmount, 0), true)} onClick={() => navigate("/opportunity-hub")} />
          <BriefStat icon={Clock} label="Customers Requiring Follow-up" value={`${followUps}`} onClick={() => navigate("/next-best-action")} />
          <BriefStat icon={TrendingUp} label="LRS Increased Overnight" value={`${increasedOvernight}`} onClick={() => navigate("/opportunity-hub?focus=high-intent")} />
          <BriefStat icon={AlertTriangle} label="High-risk Accounts" value={`${highRisk}`} onClick={() => navigate("/underwriting")} />
          <BriefStat icon={FileCheck2} label="Pre-approved Offers Ready" value={`${offersReady}`} onClick={() => navigate("/next-best-action")} />
        </div>

        <div className="mt-5 grid gap-4 border-t border-white/15 pt-5 lg:grid-cols-[1fr_auto] lg:items-center">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-white/65">Recommended first action</p>
            <div className="mt-1.5 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm">
              <span className="flex items-center gap-1.5 font-semibold"><Phone size={14} /> {recommended.actionInstruction}</span>
              <span className="text-white/75">Expected revenue <strong className="text-white">{formatINR(recommended.expectedRevenue, true)}</strong></span>
              <span className="text-white/75">Reason: {recommended.reasons.slice(0, 2).join(" and ").toLowerCase()}.</span>
            </div>
          </div>
          <div className="flex flex-wrap gap-2">
            <button
              onClick={() => openAssistant("Summarize today's opportunities.")}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-white/15 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-white/25"
            >
              <Sparkles size={14} /> AI summary
            </button>
            <button
              onClick={() => navigate(`/next-best-action?customer=${recommended.customer.id}`)}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-white px-4 py-2.5 text-sm font-semibold text-blue-700 transition hover:bg-blue-50"
            >
              Review action <ArrowRight size={14} />
            </button>
          </div>
        </div>
        <p className="mt-3 text-[11px] text-white/65">Expected relationship revenue across active opportunities: {formatINR(estRevenue, true)}.</p>
      </div>
    </motion.div>
  );
}

function BriefStat({ icon: Icon, label, value, onClick }: { icon: LucideIcon; label: string; value: string; onClick: () => void }) {
  return (
    <button onClick={onClick} className="group rounded-xl bg-white/10 p-3.5 text-left backdrop-blur-sm transition hover:bg-white/20">
      <Icon size={16} className="text-white/85 mb-2" />
      <p className="text-xl font-bold tabular-nums">{value}</p>
      <p className="text-[11px] text-white/75 mt-0.5 leading-tight">{label}</p>
    </button>
  );
}
