import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { customers } from "../data/customers";
import { Card, CardHeader } from "../components/common/Card";
import { formatINR, formatDate } from "../utils/format";
import { ToastRegion, type ToastMessage } from "../components/common/Toast";
import { Calendar, CheckCircle2, Download, Eye, FileSpreadsheet, FileText, Loader2, Mail, Printer, Search, Share2, Sparkles, X } from "lucide-react";
import { useBankingPlatform } from "../hooks/useBankingPlatform";
import { useAssistantControl } from "../hooks/useAssistantControl";
import type { ReportKind } from "../state/BankingPlatformContext";
import { downloadSimplePdf } from "../utils/pdf";

const reports = [
  { id: "RPT-2201", name: "Monthly Lending Opportunity Report", period: "June 2026", generated: "2026-07-01", type: "Portfolio Summary" },
  { id: "RPT-2202", name: "Branch Performance Scorecard", period: "Q2 FY26", generated: "2026-07-02", type: "Branch Analytics" },
  { id: "RPT-2203", name: "Underwriting Risk Digest", period: "Weekly", generated: "2026-07-06", type: "Risk & Compliance" },
  { id: "RPT-2204", name: "Relationship Manager Productivity", period: "June 2026", generated: "2026-07-03", type: "RM Performance" },
  { id: "RPT-2205", name: "High-Intent Customer Watchlist", period: "Live", generated: "2026-07-08", type: "Opportunity Tracking" },
];

const reportKinds: ReportKind[] = [
  "Daily RM Report",
  "Branch Report",
  "Executive Report",
  "Customer Report",
  "Loan Pipeline",
  "Risk Summary",
  "Revenue Forecast",
];

export default function Reports() {
  const { generatedReports, generateReport, workflows, actionStatuses, lrsByCustomer } = useBankingPlatform();
  const { openAssistant } = useAssistantControl();
  const [selectedKind, setSelectedKind] = useState<ReportKind>("Daily RM Report");
  const [branchFilter, setBranchFilter] = useState("All Branches");
  const [search, setSearch] = useState("");
  const [reportDate, setReportDate] = useState("2026-07-12");
  const [previewKind, setPreviewKind] = useState<ReportKind | null>(null);
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  const branches = ["All Branches", ...new Set(customers.map((customer) => customer.branch))];

  function notify(title: string, description?: string, tone: "success" | "info" = "success") {
    const id = Date.now();
    setToasts((current) => [...current, { id, title, description, tone }]);
    window.setTimeout(() => setToasts((current) => current.filter((toast) => toast.id !== id)), 3600);
  }

  const scopedCustomers = useMemo(() => {
    const term = search.trim().toLowerCase();
    return customers
      .filter((customer) => branchFilter === "All Branches" || customer.branch === branchFilter)
      .filter((customer) => !term || [customer.name, customer.city, customer.relationshipManager, customer.recommendedProduct].some((value) => value.toLowerCase().includes(term)));
  }, [branchFilter, search]);

  const totalPipeline = scopedCustomers.reduce((s, c) => s + c.recommendedAmount * (c.expectedAcceptance / 100), 0);
  const accepted = Object.values(actionStatuses).filter((status) => status === "Accepted").length;
  const activeWorkflows = Object.values(workflows).filter((workflow) => workflow.currentStage !== "Relationship Monitoring").length;
  const highReadiness = scopedCustomers.filter((customer) => (lrsByCustomer[customer.id] ?? customer.lri) >= 85).length;

  function reportLines(kind: ReportKind): string[] {
    return [
      `Report: ${kind}`,
      `Generated for: Sarah Thomas`,
      `Report date: ${formatDate(reportDate)}`,
      `Scope: ${branchFilter}`,
      `Customers included: ${scopedCustomers.length}`,
      `Active customer workflows: ${activeWorkflows}`,
      `Probability-weighted pipeline: INR ${Math.round(totalPipeline).toLocaleString("en-IN")}`,
      `Accepted offers: ${accepted}`,
      `High-readiness customers: ${highReadiness}`,
      "",
      ...scopedCustomers.slice(0, 12).map((customer) => `${customer.name} | LRS ${lrsByCustomer[customer.id] ?? customer.lri} | ${customer.recommendedProduct} | INR ${customer.recommendedAmount.toLocaleString("en-IN")}`),
    ];
  }

  function exportReport(kind: ReportKind, format: "pdf" | "excel" | "csv" | "print") {
    const lines = reportLines(kind);
    const filename = `${kind.toLowerCase().replaceAll(" ", "-")}-${reportDate}`;
    if (format === "pdf") {
      downloadSimplePdf(`${filename}.pdf`, `FinSight ${kind}`, lines);
      notify("PDF exported", `${kind} downloaded.`);
      return;
    }
    if (format === "csv") {
      downloadText(`${filename}.csv`, `Metric,Value\nReport,${kind}\nScope,${branchFilter}\nActive Workflows,${activeWorkflows}\nPipeline,${Math.round(totalPipeline)}\nAccepted Offers,${accepted}\n\nCustomer,LRS,Product,Amount\n${scopedCustomers.slice(0, 12).map((customer) => `${customer.name},${lrsByCustomer[customer.id] ?? customer.lri},${customer.recommendedProduct},${customer.recommendedAmount}`).join("\n")}`, "text/csv");
      notify("CSV exported", `${kind} downloaded.`);
      return;
    }
    if (format === "excel") {
      downloadText(`${filename}.xls`, `Report\t${kind}\nScope\t${branchFilter}\nActive Workflows\t${activeWorkflows}\nPipeline\t${Math.round(totalPipeline)}\nAccepted Offers\t${accepted}\n\nCustomer\tLRS\tProduct\tAmount\n${scopedCustomers.slice(0, 12).map((customer) => `${customer.name}\t${lrsByCustomer[customer.id] ?? customer.lri}\t${customer.recommendedProduct}\t${customer.recommendedAmount}`).join("\n")}`, "application/vnd.ms-excel");
      notify("Excel exported", `${kind} downloaded.`);
      return;
    }
    window.print();
  }

  function shareReport(kind: ReportKind) {
    const shareUrl = `${window.location.origin}/reports?kind=${encodeURIComponent(kind)}`;
    if (navigator.clipboard?.writeText) {
      navigator.clipboard.writeText(shareUrl).then(
        () => notify("Share link copied", shareUrl, "info"),
        () => notify("Share link ready", shareUrl, "info"),
      );
    } else {
      notify("Share link ready", shareUrl, "info");
    }
  }

  function emailReport(kind: ReportKind) {
    const subject = encodeURIComponent(`FinSight ${kind}`);
    const body = encodeURIComponent(reportLines(kind).join("\n"));
    window.open(`mailto:?subject=${subject}&body=${body}`, "_blank");
    notify("Email drafted", `${kind} prepared for delivery.`, "info");
  }

  function exportRecentReport(reportName: string, kind: ReportKind) {
    downloadSimplePdf(`${reportName.toLowerCase().replaceAll(" ", "-")}.pdf`, `FinSight ${reportName}`, reportLines(kind));
    notify("Report exported", `${reportName} downloaded.`);
  }

  return (
    <div className="space-y-6">
      <ToastRegion toasts={toasts} onDismiss={(id) => setToasts((current) => current.filter((toast) => toast.id !== id))} />

      <div className="flex items-center justify-between flex-wrap gap-3">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 tracking-tight">Reports</h1>
          <p className="text-slate-500 text-sm mt-1">Generate and export lending intelligence reports for stakeholders.</p>
        </div>
        <button
          onClick={() => { generateReport(selectedKind); notify("Report generation started", `${selectedKind} is being prepared.`, "info"); }}
          className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-blue-600 text-white text-sm font-medium hover:bg-blue-700 transition"
        >
          <FileText size={15} /> Generate New Report
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <Card>
          <p className="text-xs text-slate-400">Reports Generated</p>
          <p className="text-2xl font-bold text-slate-900 mt-1">{reports.length + generatedReports.length}</p>
          <p className="text-xs text-slate-500 mt-1">This month</p>
        </Card>
        <Card>
          <p className="text-xs text-slate-400">Portfolio Pipeline Covered</p>
          <p className="text-2xl font-bold text-slate-900 mt-1">{formatINR(totalPipeline, true)}</p>
          <p className="text-xs text-slate-500 mt-1">{branchFilter}</p>
        </Card>
        <Card>
          <p className="text-xs text-slate-400">Scheduled Reports</p>
          <p className="text-2xl font-bold text-slate-900 mt-1">3</p>
          <p className="text-xs text-slate-500 mt-1">Auto-delivered weekly &amp; monthly</p>
        </Card>
      </div>

      <Card>
        <CardHeader title="Enterprise Report Center" subtitle="Generate reports from the same live workflow data used across FinSight" />

        <div className="mb-4 flex flex-wrap items-end gap-3">
          <label className="text-xs font-medium text-slate-500">
            <span className="mb-1 block uppercase tracking-wide">Report date</span>
            <span className="relative block">
              <Calendar size={14} className="pointer-events-none absolute left-2.5 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                type="date"
                value={reportDate}
                onChange={(event) => setReportDate(event.target.value)}
                className="rounded-lg border border-slate-200 bg-white py-2 pl-8 pr-2 text-xs text-slate-700 outline-none focus:border-blue-400"
              />
            </span>
          </label>
          <label className="text-xs font-medium text-slate-500">
            <span className="mb-1 block uppercase tracking-wide">Branch</span>
            <select
              value={branchFilter}
              onChange={(event) => setBranchFilter(event.target.value)}
              className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs text-slate-700 outline-none focus:border-blue-400"
            >
              {branches.map((branch) => <option key={branch} value={branch}>{branch}</option>)}
            </select>
          </label>
          <label className="min-w-[200px] flex-1 text-xs font-medium text-slate-500">
            <span className="mb-1 block uppercase tracking-wide">Search</span>
            <span className="relative block">
              <Search size={14} className="pointer-events-none absolute left-2.5 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder="Filter customers in this report…"
                className="w-full rounded-lg border border-slate-200 bg-white py-2 pl-8 pr-2 text-xs text-slate-700 outline-none focus:border-blue-400"
              />
            </span>
          </label>
        </div>

        <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 xl:grid-cols-7">
          {reportKinds.map((kind) => (
            <button
              key={kind}
              onClick={() => setSelectedKind(kind)}
              className={`rounded-xl border p-3 text-left text-xs font-semibold transition ${selectedKind === kind ? "border-blue-300 bg-blue-50 text-blue-700 ring-1 ring-blue-100" : "border-slate-100 text-slate-600 hover:border-blue-200 hover:bg-slate-50"}`}
            >
              <FileText size={15} className="mb-2" />
              {kind}
            </button>
          ))}
        </div>

        <div className="mt-4 flex flex-wrap items-center gap-2 rounded-xl bg-slate-50 p-3">
          <span className="mr-auto text-sm text-slate-600">Selected: <strong className="text-slate-800">{selectedKind}</strong> · {scopedCustomers.length} customers</span>
          <ExportButton icon={Eye} label="Preview" onClick={() => setPreviewKind(selectedKind)} />
          <ExportButton icon={Sparkles} label="AI Summary" onClick={() => openAssistant(`Summarize the ${selectedKind} for ${branchFilter}.`)} />
          <ExportButton icon={Download} label="PDF" onClick={() => exportReport(selectedKind, "pdf")} />
          <ExportButton icon={FileSpreadsheet} label="Excel" onClick={() => exportReport(selectedKind, "excel")} />
          <ExportButton icon={Download} label="CSV" onClick={() => exportReport(selectedKind, "csv")} />
          <ExportButton icon={Printer} label="Print" onClick={() => exportReport(selectedKind, "print")} />
          <ExportButton icon={Share2} label="Share" onClick={() => shareReport(selectedKind)} />
          <ExportButton icon={Mail} label="Email" onClick={() => emailReport(selectedKind)} />
        </div>
      </Card>

      <Card padded={false}>
        <div className="p-6 pb-4">
          <CardHeader title="Generated Reports" subtitle="Live report jobs and completed outputs" />
        </div>
        <div className="divide-y divide-slate-50">
          {generatedReports.length === 0 && (
            <p className="px-6 py-8 text-center text-sm text-slate-400">No live jobs yet. Use “Generate New Report” to create one.</p>
          )}
          {generatedReports.map((report) => (
            <div key={report.id} className="flex flex-wrap items-center gap-3 px-6 py-4">
              <span className={`flex h-9 w-9 items-center justify-center rounded-lg ${report.status === "Ready" ? "bg-emerald-50 text-emerald-600" : "bg-blue-50 text-blue-600"}`}>
                {report.status === "Ready" ? <CheckCircle2 size={16} /> : <Loader2 size={16} className="animate-spin" />}
              </span>
              <div className="min-w-0 flex-1">
                <p className="text-sm font-semibold text-slate-800">{report.kind}</p>
                <p className="mt-0.5 text-xs text-slate-400">{report.owner} · {formatDate(report.generatedAt)}</p>
              </div>
              <span className="text-xs font-medium text-slate-500">{report.status}</span>
              {report.status === "Ready" && (
                <div className="flex gap-1.5">
                  <ExportButton icon={Eye} label="Preview" onClick={() => setPreviewKind(report.kind)} />
                  <ExportButton icon={Download} label="PDF" onClick={() => exportReport(report.kind, "pdf")} />
                  <ExportButton icon={FileSpreadsheet} label="Excel" onClick={() => exportReport(report.kind, "excel")} />
                  <ExportButton icon={Download} label="CSV" onClick={() => exportReport(report.kind, "csv")} />
                </div>
              )}
            </div>
          ))}
        </div>
      </Card>

      <Card padded={false}>
        <div className="p-6 pb-4">
          <CardHeader title="Recent Reports" subtitle="Download or share with stakeholders" />
        </div>
        <div className="divide-y divide-slate-50">
          {reports.map((r, index) => {
            const kind = reportKinds[index % reportKinds.length];
            return (
              <div key={r.id} className="flex items-center gap-4 px-6 py-4 hover:bg-slate-50/60 transition">
                <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center shrink-0">
                  <FileText size={18} />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-semibold text-slate-800 truncate">{r.name}</p>
                  <div className="flex items-center gap-3 text-xs text-slate-400 mt-0.5">
                    <span>{r.type}</span>
                    <span className="flex items-center gap-1"><Calendar size={11} /> {r.period}</span>
                    <span>Generated {formatDate(r.generated)}</span>
                  </div>
                </div>
                <button
                  onClick={() => setPreviewKind(kind)}
                  className="flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-medium text-slate-600 border border-slate-200 hover:bg-slate-50 transition shrink-0"
                >
                  <Eye size={13} /> Preview
                </button>
                <button
                  onClick={() => exportRecentReport(r.name, kind)}
                  className="flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-medium text-slate-600 border border-slate-200 hover:bg-slate-50 transition shrink-0"
                >
                  <Download size={13} /> Export
                </button>
              </div>
            );
          })}
        </div>
      </Card>

      <ReportPreview
        kind={previewKind}
        scopeLabel={branchFilter}
        reportDate={reportDate}
        lines={previewKind ? reportLines(previewKind) : []}
        customers={scopedCustomers.slice(0, 12).map((customer) => ({
          name: customer.name,
          lrs: lrsByCustomer[customer.id] ?? customer.lri,
          product: customer.recommendedProduct,
          amount: customer.recommendedAmount,
        }))}
        summary={{ pipeline: totalPipeline, activeWorkflows, accepted, highReadiness }}
        onClose={() => setPreviewKind(null)}
        onExport={(format) => previewKind && exportReport(previewKind, format)}
        onAiSummary={() => previewKind && openAssistant(`Summarize the ${previewKind} for ${branchFilter}.`)}
      />
    </div>
  );
}

function ReportPreview({
  kind,
  scopeLabel,
  reportDate,
  lines,
  customers: rows,
  summary,
  onClose,
  onExport,
  onAiSummary,
}: {
  kind: ReportKind | null;
  scopeLabel: string;
  reportDate: string;
  lines: string[];
  customers: { name: string; lrs: number; product: string; amount: number }[];
  summary: { pipeline: number; activeWorkflows: number; accepted: number; highReadiness: number };
  onClose: () => void;
  onExport: (format: "pdf" | "excel" | "csv" | "print") => void;
  onAiSummary: () => void;
}) {
  return (
    <AnimatePresence>
      {kind && (
        <div className="fixed inset-0 z-[80] flex items-center justify-center p-4">
          <motion.button
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm"
            aria-label="Close preview"
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.97, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: 12 }}
            className="relative flex max-h-[85vh] w-full max-w-2xl flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl"
            role="dialog"
            aria-modal="true"
          >
            <div className="flex items-center gap-3 border-b border-slate-100 px-5 py-4">
              <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-blue-50 text-blue-600"><FileText size={18} /></span>
              <div className="flex-1">
                <p className="text-[11px] font-semibold uppercase tracking-wide text-blue-600">Report Preview</p>
                <h3 className="text-base font-bold text-slate-900">FinSight {kind}</h3>
                <p className="text-xs text-slate-500">{scopeLabel} · {formatDate(reportDate)}</p>
              </div>
              <button onClick={onClose} className="flex h-8 w-8 items-center justify-center rounded-lg text-slate-400 transition hover:bg-slate-100 hover:text-slate-600" aria-label="Close">
                <X size={17} />
              </button>
            </div>

            <div className="overflow-y-auto p-5">
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                <SummaryTile label="Pipeline" value={formatINR(summary.pipeline, true)} />
                <SummaryTile label="Active Workflows" value={summary.activeWorkflows.toString()} />
                <SummaryTile label="Accepted Offers" value={summary.accepted.toString()} />
                <SummaryTile label="High Readiness" value={summary.highReadiness.toString()} />
              </div>

              <div className="mt-5 overflow-hidden rounded-xl border border-slate-100">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="bg-slate-50/70 text-left text-[11px] uppercase tracking-wide text-slate-500">
                      <th className="px-4 py-2.5 font-medium">Customer</th>
                      <th className="px-4 py-2.5 font-medium">LRS</th>
                      <th className="px-4 py-2.5 font-medium">Product</th>
                      <th className="px-4 py-2.5 font-medium">Amount</th>
                    </tr>
                  </thead>
                  <tbody>
                    {rows.map((row) => (
                      <tr key={row.name} className="border-t border-slate-50">
                        <td className="px-4 py-2.5 font-medium text-slate-700">{row.name}</td>
                        <td className="px-4 py-2.5 tabular-nums text-slate-600">{row.lrs}</td>
                        <td className="px-4 py-2.5 text-slate-600">{row.product}</td>
                        <td className="px-4 py-2.5 tabular-nums text-slate-700">{formatINR(row.amount, true)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <details className="mt-4 rounded-xl border border-slate-100 bg-slate-50 p-3">
                <summary className="cursor-pointer text-xs font-semibold text-slate-500">Raw report content</summary>
                <pre className="mt-2 whitespace-pre-wrap text-[11px] leading-relaxed text-slate-500">{lines.join("\n")}</pre>
              </details>
            </div>

            <div className="flex flex-wrap items-center gap-2 border-t border-slate-100 px-5 py-3">
              <ExportButton icon={Sparkles} label="AI Summary" onClick={onAiSummary} />
              <ExportButton icon={Download} label="PDF" onClick={() => onExport("pdf")} />
              <ExportButton icon={FileSpreadsheet} label="Excel" onClick={() => onExport("excel")} />
              <ExportButton icon={Download} label="CSV" onClick={() => onExport("csv")} />
              <ExportButton icon={Printer} label="Print" onClick={() => onExport("print")} />
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}

function SummaryTile({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-xl bg-slate-50 p-3">
      <p className="text-[11px] uppercase tracking-wide text-slate-400">{label}</p>
      <p className="mt-1 text-lg font-bold text-slate-900 tabular-nums">{value}</p>
    </div>
  );
}

function ExportButton({ icon: Icon, label, onClick }: { icon: typeof Download; label: string; onClick: () => void }) {
  return (
    <button onClick={onClick} className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-2.5 py-2 text-xs font-semibold text-slate-600 transition hover:border-blue-200 hover:bg-blue-50 hover:text-blue-700">
      <Icon size={13} /> {label}
    </button>
  );
}

function downloadText(filename: string, content: string, type: string) {
  const url = URL.createObjectURL(new Blob([content], { type }));
  const anchor = document.createElement("a");
  anchor.href = url;
  anchor.download = filename;
  anchor.click();
  URL.revokeObjectURL(url);
}
