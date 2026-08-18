import { useState } from "react";
import { Card, CardHeader } from "../components/common/Card";
import { Bell, CheckCircle2, History, KeyRound, Monitor, Save, Shield, Sliders, UserRound, Users } from "lucide-react";

function Toggle({ checked, onChange }: { checked: boolean; onChange: (v: boolean) => void }) {
  return (
    <button
      onClick={() => onChange(!checked)}
      className={`w-10 h-6 rounded-full transition-colors relative shrink-0 ${checked ? "bg-blue-600" : "bg-slate-200"}`}
    >
      <span
        className="absolute top-0.5 w-5 h-5 rounded-full bg-white shadow transition-transform left-0.5"
        style={{ transform: checked ? "translateX(1.1rem)" : "translateX(0)" }}
      />
    </button>
  );
}

export default function Settings() {
  const [notifications, setNotifications] = useState({ highPriority: true, dailyBrief: true, riskAlerts: true, weeklyDigest: false });
  const [thresholds, setThresholds] = useState({ lri: 65, intent: 70 });
  const [mfaEnabled, setMfaEnabled] = useState(true);
  const [saved, setSaved] = useState(false);

  function saveSettings() {
    localStorage.setItem("finsight-settings", JSON.stringify({ notifications, thresholds, mfaEnabled }));
    setSaved(true);
    window.setTimeout(() => setSaved(false), 2200);
  }

  return (
    <div className="space-y-6 max-w-3xl">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 tracking-tight">Settings</h1>
          <p className="text-slate-500 text-sm mt-1">Configure your FinSight workspace and alert preferences.</p>
        </div>
        <button onClick={saveSettings} className="inline-flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-700">
          {saved ? <CheckCircle2 size={15} /> : <Save size={15} />} {saved ? "Settings Saved" : "Save Changes"}
        </button>
      </div>

      <Card>
        <CardHeader title="User Profile" subtitle="Relationship manager identity and branch context" action={<UserRound size={18} className="text-slate-400" />} />
        <div className="grid gap-4 sm:grid-cols-[auto_1fr]">
          <span className="flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-600 to-teal-600 text-lg font-bold text-white">ST</span>
          <div className="grid gap-3 sm:grid-cols-2">
            <ProfileField label="Name" value="Sarah Thomas" />
            <ProfileField label="Role" value="Senior Relationship Manager" />
            <ProfileField label="Employee ID" value="IDBI-RM-1048" />
            <ProfileField label="Home Branch" value="Bandra Kurla Complex" />
          </div>
        </div>
      </Card>

      <Card>
        <CardHeader title="Notifications" subtitle="Choose what FinSight alerts you about" action={<Bell size={18} className="text-slate-400" />} />
        <div className="space-y-4">
          <SettingRow label="High Priority Lead Alerts" desc="Get notified when a customer crosses into Priority 1">
            <Toggle checked={notifications.highPriority} onChange={(v) => setNotifications((n) => ({ ...n, highPriority: v }))} />
          </SettingRow>
          <SettingRow label="Morning Brief" desc="Daily summary delivered before 8:00 AM">
            <Toggle checked={notifications.dailyBrief} onChange={(v) => setNotifications((n) => ({ ...n, dailyBrief: v }))} />
          </SettingRow>
          <SettingRow label="Repayment Risk Alerts" desc="Notify when a customer's capacity score declines">
            <Toggle checked={notifications.riskAlerts} onChange={(v) => setNotifications((n) => ({ ...n, riskAlerts: v }))} />
          </SettingRow>
          <SettingRow label="Weekly Portfolio Digest" desc="Summary email every Monday morning">
            <Toggle checked={notifications.weeklyDigest} onChange={(v) => setNotifications((n) => ({ ...n, weeklyDigest: v }))} />
          </SettingRow>
        </div>
      </Card>

      <Card>
        <CardHeader title="Lead Qualification Thresholds" subtitle="Tune what counts as a qualified opportunity" action={<Sliders size={18} className="text-slate-400" />} />
        <div className="space-y-5">
          <div>
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm text-slate-600">Minimum Lending Readiness Index</span>
              <span className="text-sm font-semibold text-slate-900">{thresholds.lri}</span>
            </div>
            <input type="range" min={40} max={90} value={thresholds.lri} onChange={(e) => setThresholds((t) => ({ ...t, lri: Number(e.target.value) }))} className="w-full accent-blue-600" />
          </div>
          <div>
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm text-slate-600">Minimum Intent Score</span>
              <span className="text-sm font-semibold text-slate-900">{thresholds.intent}</span>
            </div>
            <input type="range" min={40} max={95} value={thresholds.intent} onChange={(e) => setThresholds((t) => ({ ...t, intent: Number(e.target.value) }))} className="w-full accent-blue-600" />
          </div>
        </div>
      </Card>

      <Card>
        <CardHeader title="Team & Access" subtitle="Manage relationship manager roles" action={<Users size={18} className="text-slate-400" />} />
        <div className="space-y-2.5">
          {["Sarah Thomas — Senior RM (You)", "Aditya Rao — RM, Koramangala Branch", "Meenakshi Iyer — RM, Connaught Place Branch", "Rohit Malhotra — RM, Cyber City Branch"].map((t) => (
            <div key={t} className="flex items-center justify-between p-3 rounded-xl border border-slate-100 text-sm text-slate-600">
              {t}
              <span className="text-xs text-emerald-600 font-medium">Active</span>
            </div>
          ))}
        </div>
      </Card>

      <Card>
        <CardHeader title="Compliance & Data" subtitle="Governance for customer data usage" action={<Shield size={18} className="text-slate-400" />} />
        <p className="text-sm text-slate-500 leading-relaxed">
          FinSight processes transaction and behavioural data strictly within your bank's consent and data-governance framework.
          Recommendations are decision-support only; final credit decisions remain with authorised underwriters.
        </p>
      </Card>

      <Card>
        <CardHeader title="Security & Sessions" subtitle="Authentication controls and current access" action={<KeyRound size={18} className="text-slate-400" />} />
        <SettingRow label="Multi-factor Authentication" desc="Required for offer approvals and credit decisions">
          <Toggle checked={mfaEnabled} onChange={setMfaEnabled} />
        </SettingRow>
        <div className="mt-5 border-t border-slate-100 pt-5">
          <div className="flex items-center gap-3 rounded-xl border border-emerald-100 bg-emerald-50/50 p-3">
            <Monitor size={16} className="text-emerald-600" />
            <div className="flex-1">
              <p className="text-sm font-semibold text-slate-800">Current session · FinSight workstation</p>
              <p className="mt-0.5 text-xs text-slate-500">Mumbai, Maharashtra · Active now · Secure device</p>
            </div>
            <span className="text-xs font-semibold text-emerald-600">Current</span>
          </div>
        </div>
      </Card>

      <Card>
        <CardHeader title="Audit Log" subtitle="Recent configuration and access activity" action={<History size={18} className="text-slate-400" />} />
        <div className="space-y-2">
          {[
            ["Notification policy updated", "Sarah Thomas · Today, 08:42"],
            ["Daily RM report exported", "Sarah Thomas · Yesterday, 17:18"],
            ["High-value offer approved", "Sarah Thomas · Yesterday, 15:05"],
            ["Secure session verified", "System · 8 Jul, 09:00"],
          ].map(([event, detail]) => (
            <div key={event} className="flex items-center justify-between gap-4 rounded-xl border border-slate-100 p-3">
              <p className="text-sm font-medium text-slate-700">{event}</p>
              <p className="text-xs text-slate-400">{detail}</p>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}

function ProfileField({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-xl border border-slate-100 bg-slate-50 p-3">
      <p className="text-[10px] uppercase tracking-wide text-slate-400">{label}</p>
      <p className="mt-1 text-sm font-semibold text-slate-700">{value}</p>
    </div>
  );
}

function SettingRow({ label, desc, children }: { label: string; desc: string; children: React.ReactNode }) {
  return (
    <div className="flex items-center justify-between gap-4">
      <div>
        <p className="text-sm font-medium text-slate-800">{label}</p>
        <p className="text-xs text-slate-500 mt-0.5">{desc}</p>
      </div>
      {children}
    </div>
  );
}
