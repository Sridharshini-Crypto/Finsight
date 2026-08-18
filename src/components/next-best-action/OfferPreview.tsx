import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Check, Download, Edit3, Eye, Mail, MessageCircle, Send, ShieldCheck, Sparkles } from "lucide-react";
import { Card, CardHeader } from "../common/Card";
import { Badge } from "../common/Badge";
import { formatINR } from "../../utils/format";
import { downloadSimplePdf } from "../../utils/pdf";
import type { NextBestActionRecord, OfferTerms } from "../../data/nextBestActions";
import type { OfferWorkflowStatus } from "../../state/BankingPlatformContext";

export function OfferPreview({
  record,
  offerStatus,
  onOfferStatusChange,
  onNotify,
  onActivity,
}: {
  record: NextBestActionRecord;
  offerStatus: OfferWorkflowStatus;
  onOfferStatusChange: (status: OfferWorkflowStatus) => void;
  onNotify: (title: string, description?: string) => void;
  onActivity: (description: string) => void;
}) {
  const [offer, setOffer] = useState<OfferTerms>(record.offer);
  const [editing, setEditing] = useState(false);
  const [approved, setApproved] = useState(false);
  const [showPreview, setShowPreview] = useState(true);
  const [insuranceIncluded, setInsuranceIncluded] = useState(true);
  const [rmNotes, setRmNotes] = useState("Prioritise relationship pricing and confirm property documentation during the call.");

  useEffect(() => {
    setOffer(record.offer);
    setEditing(false);
    setApproved(false);
    setShowPreview(true);
    setInsuranceIncluded(true);
    setRmNotes("Prioritise relationship pricing and confirm property documentation during the call.");
  }, [record.customer.id, record.offer]);

  function updateNumber(field: "amount" | "interestRate" | "emi" | "tenureMonths" | "processingFee", value: string) {
    const nextValue = Number(value);
    if (Number.isFinite(nextValue)) {
      setOffer((current) => ({ ...current, [field]: nextValue }));
    }
  }

  function approveOffer() {
    setApproved(true);
    setEditing(false);
    onOfferStatusChange("Approved");
    onNotify("Offer approved", `${record.customer.name}'s offer is ready to send.`);
    onActivity(`Offer approved for ${record.customer.name}`);
  }

  function sendOffer(channel = "email and WhatsApp") {
    onOfferStatusChange("Sent");
    onNotify("Offer sent successfully", `Delivered to ${record.customer.name} by ${channel}.`);
    onActivity(`${offer.loanType} offer sent to ${record.customer.name} by ${channel}`);
  }

  function downloadOffer() {
    downloadSimplePdf(
      `${record.customer.name.replaceAll(" ", "-")}-${offer.loanType.replaceAll(" ", "-")}-offer.pdf`,
      "FinSight Personalised Loan Offer",
      [
        `Customer: ${record.customer.name}`,
        `Loan type: ${offer.loanType}`,
        `Loan amount: INR ${offer.amount.toLocaleString("en-IN")}`,
        `Interest rate: ${offer.interestRate.toFixed(2)}% p.a.`,
        `Estimated EMI: INR ${offer.emi.toLocaleString("en-IN")}`,
        `Tenure: ${offer.tenureMonths} months`,
        `Processing fee: INR ${offer.processingFee.toLocaleString("en-IN")}`,
        `Loan protection insurance: ${insuranceIncluded ? `Included (INR ${Math.round(offer.amount * 0.002).toLocaleString("en-IN")})` : "Not included"}`,
        `Offer valid until: ${offer.validity}`,
        `RM notes: ${rmNotes}`,
        "",
        offer.summary,
      ],
    );
    onNotify("PDF downloaded", "The personalised offer is ready to share.");
    onActivity(`Offer PDF downloaded for ${record.customer.name}`);
  }

  return (
    <Card>
      <CardHeader
        title="Offer Preview"
        subtitle="AI-generated terms with relationship-based pricing"
        action={
          <div className="flex items-center gap-2">
            <Badge tone={offerStatus === "Accepted" || offerStatus === "Approved" ? "green" : offerStatus === "Rejected" ? "red" : offerStatus === "Sent" || offerStatus === "Viewed" ? "blue" : "slate"}>{offerStatus}</Badge>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-blue-50 px-2.5 py-1 text-xs font-medium text-blue-700 ring-1 ring-inset ring-blue-200">
              <Sparkles size={12} /> Personalised
            </span>
          </div>
        }
      />

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
        <OfferField label="Loan Type" value={offer.loanType} />
        {editing ? (
          <>
            <NumberField label="Loan Amount" value={offer.amount} onChange={(value) => updateNumber("amount", value)} />
            <NumberField label="Interest Rate %" value={offer.interestRate} step="0.05" onChange={(value) => updateNumber("interestRate", value)} />
            <NumberField label="EMI" value={offer.emi} onChange={(value) => updateNumber("emi", value)} />
            <NumberField label="Tenure (months)" value={offer.tenureMonths} onChange={(value) => updateNumber("tenureMonths", value)} />
            <NumberField label="Processing Fee" value={offer.processingFee} onChange={(value) => updateNumber("processingFee", value)} />
          </>
        ) : (
          <>
            <OfferField label="Loan Amount" value={formatINR(offer.amount)} />
            <OfferField label="Interest Rate" value={`${offer.interestRate.toFixed(2)}% p.a.`} />
            <OfferField label="Estimated EMI" value={`${formatINR(offer.emi)} / month`} />
            <OfferField label="Repayment Period" value={`${offer.tenureMonths / 12} years`} />
            <OfferField label="Processing Fee" value={formatINR(offer.processingFee)} />
            <OfferField label="Insurance" value={insuranceIncluded ? formatINR(Math.round(offer.amount * 0.002)) : "Not included"} />
            <OfferField label="Approval Status" value={offerStatus} />
          </>
        )}
      </div>

      <div className="mt-4 grid gap-3 sm:grid-cols-[220px_1fr]">
        <label className="flex items-center justify-between rounded-xl border border-slate-100 bg-slate-50 p-3">
          <span className="flex items-center gap-2 text-xs font-semibold text-slate-700"><ShieldCheck size={14} className="text-blue-600" /> Loan insurance</span>
          <input type="checkbox" checked={insuranceIncluded} onChange={(event) => setInsuranceIncluded(event.target.checked)} className="h-4 w-4 accent-blue-600" />
        </label>
        <label className="rounded-xl border border-slate-100 bg-slate-50 p-3">
          <span className="text-[11px] font-medium uppercase tracking-wide text-slate-400">RM Notes</span>
          <input
            value={rmNotes}
            onChange={(event) => setRmNotes(event.target.value)}
            className="mt-1 w-full bg-transparent text-xs text-slate-700 outline-none"
          />
        </label>
      </div>

      <AnimatePresence initial={false}>
        {showPreview && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="overflow-hidden"
          >
            <div className="mt-4 rounded-xl border border-blue-100 bg-blue-50/50 p-4">
              <p className="text-sm font-semibold text-slate-900">{offer.greeting}</p>
              {editing ? (
                <textarea
                  value={offer.summary}
                  onChange={(event) => setOffer((current) => ({ ...current, summary: event.target.value }))}
                  rows={3}
                  className="mt-2 w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm leading-relaxed text-slate-600 outline-none transition focus:border-blue-400 focus:ring-2 focus:ring-blue-500/20"
                />
              ) : (
                <p className="mt-1.5 text-sm leading-relaxed text-slate-600">{offer.summary}</p>
              )}
              <div className="mt-3 flex items-center justify-between border-t border-blue-100 pt-3 text-xs">
                <span className="text-slate-500">Offer valid until</span>
                <span className="font-semibold text-slate-800">{offer.validity}</span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {approved && (
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            className="mt-4 flex items-center gap-2 rounded-xl bg-emerald-50 px-3.5 py-2.5 text-sm font-medium text-emerald-700"
          >
            <span className="flex h-6 w-6 items-center justify-center rounded-full bg-emerald-600 text-white">
              <Check size={14} />
            </span>
            Approved by Sarah Thomas · Ready for customer delivery
          </motion.div>
        )}
      </AnimatePresence>

      <div className="mt-5 flex flex-wrap gap-2">
        <ActionButton icon={Eye} label={showPreview ? "Hide Preview" : "Preview"} onClick={() => setShowPreview((visible) => !visible)} />
        <ActionButton icon={Edit3} label={editing ? "Save Edits" : "Edit"} onClick={() => setEditing((current) => !current)} />
        <ActionButton icon={Check} label="Approve" onClick={approveOffer} tone="success" />
        <ActionButton icon={Send} label="Send" onClick={() => sendOffer()} tone="primary" />
        <ActionButton icon={Mail} label="Email" onClick={() => sendOffer("email")} />
        <ActionButton icon={MessageCircle} label="WhatsApp" onClick={() => sendOffer("WhatsApp")} />
        <ActionButton icon={Download} label="Download PDF" onClick={downloadOffer} />
      </div>
    </Card>
  );
}

function OfferField({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-xl bg-slate-50 p-3">
      <p className="text-[11px] font-medium uppercase tracking-wide text-slate-400">{label}</p>
      <p className="mt-1 text-sm font-semibold text-slate-900">{value}</p>
    </div>
  );
}

function NumberField({
  label,
  value,
  step = "1",
  onChange,
}: {
  label: string;
  value: number;
  step?: string;
  onChange: (value: string) => void;
}) {
  return (
    <label className="rounded-xl bg-slate-50 p-3">
      <span className="text-[11px] font-medium uppercase tracking-wide text-slate-400">{label}</span>
      <input
        type="number"
        value={value}
        step={step}
        onChange={(event) => onChange(event.target.value)}
        className="mt-1 w-full bg-transparent text-sm font-semibold text-slate-900 outline-none"
      />
    </label>
  );
}

function ActionButton({
  icon: Icon,
  label,
  onClick,
  tone = "default",
}: {
  icon: typeof Eye;
  label: string;
  onClick: () => void;
  tone?: "default" | "primary" | "success";
}) {
  const classes = tone === "primary"
    ? "border-blue-600 bg-blue-600 text-white hover:bg-blue-700"
    : tone === "success"
      ? "border-emerald-200 bg-emerald-50 text-emerald-700 hover:bg-emerald-100"
      : "border-slate-200 bg-white text-slate-600 hover:bg-slate-50";

  return (
    <button
      onClick={onClick}
      className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-2 text-xs font-semibold transition ${classes}`}
    >
      <Icon size={14} /> {label}
    </button>
  );
}
