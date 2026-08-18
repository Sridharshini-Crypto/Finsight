import { useState } from "react";
import { Search, Bell, Download, ChevronDown, CheckCheck, X, AlertTriangle, Command, Sparkles } from "lucide-react";
import { customers } from "../../data/customers";
import { useLocation, useNavigate } from "react-router-dom";
import { initials } from "../../utils/format";
import { useBankingPlatform } from "../../hooks/useBankingPlatform";
import { useAssistantControl } from "../../hooks/useAssistantControl";
import { pagePrompt } from "../../utils/pagePrompt";

export function Topbar({ onOpenCommandPalette }: { onOpenCommandPalette: () => void }) {
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);
  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const [notificationFilter, setNotificationFilter] = useState<"All" | "Unread">("All");
  const [notificationQuery, setNotificationQuery] = useState("");
  const [branchOpen, setBranchOpen] = useState(false);
  const [selectedBranch, setSelectedBranch] = useState("All Branches");
  const navigate = useNavigate();
  const location = useLocation();
  const { openAssistant } = useAssistantControl();
  const currentPrompt = pagePrompt(location.pathname, location.search);
  const { notifications, markNotificationRead, markAllNotificationsRead, dismissNotification } = useBankingPlatform();
  const unreadCount = notifications.filter((notification) => !notification.read).length;

  function openNotification(notification: (typeof notifications)[number]) {
    markNotificationRead(notification.id);
    navigate(notificationRoute(notification));
    setNotificationsOpen(false);
  }
  const filteredNotifications = notifications.filter((notification) => {
    const matchesFilter = notificationFilter === "All" || !notification.read;
    const normalized = notificationQuery.toLowerCase();
    return matchesFilter && (!normalized || notification.title.toLowerCase().includes(normalized) || notification.message.toLowerCase().includes(normalized));
  });

  const results = query.length > 1
    ? customers.filter((customer) => {
      const normalized = query.toLowerCase();
      const matchesBranch = selectedBranch === "All Branches" || customer.branch === selectedBranch;
      const matchesQuery = [
        customer.name,
        customer.city,
        customer.branch,
        customer.relationshipManager,
        customer.recommendedProduct,
        customer.occupation,
      ].some((value) => value.toLowerCase().includes(normalized));
      return matchesBranch && matchesQuery;
    }).slice(0, 6)
    : [];
  const branches = [...new Set(customers.map((customer) => customer.branch))];

  return (
    <header className="h-16 sticky top-0 z-30 bg-white/90 backdrop-blur border-b border-slate-200 flex items-center gap-4 px-4 sm:px-6">
      <div className="relative flex-1 max-w-md">
        <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
        <input
          id="global-search"
          value={query}
          onChange={(e) => { setQuery(e.target.value); setOpen(true); }}
          onFocus={() => setOpen(true)}
          onBlur={() => setTimeout(() => setOpen(false), 150)}
          placeholder="Search customers, branches, RMs…  /"
          className="w-full pl-9 pr-3 py-2 rounded-xl bg-slate-50 border border-slate-200 text-sm text-slate-700 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500/30 focus:border-blue-400 transition"
        />
        {open && results.length > 0 && (
          <div className="absolute mt-2 w-full bg-white border border-slate-200 rounded-xl shadow-lg overflow-hidden z-40">
            {results.map((c) => (
              <button
                key={c.id}
                onClick={() => navigate(`/customer-360?id=${c.id}`)}
                className="w-full text-left px-4 py-2.5 hover:bg-slate-50 flex items-center gap-3 border-b border-slate-100 last:border-0"
              >
                <span
                  className="w-7 h-7 rounded-full flex items-center justify-center text-[11px] font-semibold text-white shrink-0"
                  style={{ background: c.avatarColor }}
                >
                  {initials(c.name)}
                </span>
                <span className="text-sm text-slate-700">{c.name}</span>
                <span className="ml-auto text-right">
                  <span className="block text-xs text-slate-400">{c.city}</span>
                  <span className="block text-[10px] text-blue-500">{c.recommendedProduct}</span>
                </span>
              </button>
            ))}
          </div>
        )}
      </div>

      <div className="ml-auto flex items-center gap-2 sm:gap-3">
        <div className="relative hidden sm:block">
          <button onClick={() => setBranchOpen((current) => !current)} className="flex max-w-40 items-center gap-1.5 truncate px-3 py-2 rounded-lg text-sm text-slate-600 border border-slate-200 hover:bg-slate-50 transition">
            <span className="truncate">{selectedBranch}</span> <ChevronDown size={14} className="shrink-0" />
          </button>
          {branchOpen && (
            <div className="absolute right-0 mt-2 max-h-72 w-64 overflow-y-auto rounded-xl border border-slate-200 bg-white p-1.5 shadow-lg">
              {["All Branches", ...branches].map((branch) => (
                <button
                  key={branch}
                  onClick={() => {
                    setSelectedBranch(branch);
                    setBranchOpen(false);
                  }}
                  className={`w-full rounded-lg px-3 py-2 text-left text-xs transition ${selectedBranch === branch ? "bg-blue-50 font-semibold text-blue-700" : "text-slate-600 hover:bg-slate-50"}`}
                >
                  {branch}
                </button>
              ))}
            </div>
          )}
        </div>
        <button
          onClick={onOpenCommandPalette}
          className="hidden md:flex items-center gap-1.5 px-3 py-2 rounded-lg text-sm text-slate-500 border border-slate-200 hover:bg-slate-50 transition"
          aria-label="Open command palette"
        >
          <Command size={14} /> <span className="text-slate-400">Ctrl K</span>
        </button>
        <button
          onClick={() => openAssistant(currentPrompt.prompt)}
          className="hidden sm:flex items-center gap-1.5 px-3 py-2 rounded-lg text-sm font-medium text-blue-700 border border-blue-200 bg-blue-50 hover:bg-blue-100 transition"
          title={currentPrompt.prompt}
        >
          <Sparkles size={14} /> Ask AI
        </button>
        <button onClick={() => navigate("/reports")} className="hidden lg:flex items-center gap-1.5 px-3 py-2 rounded-lg text-sm text-slate-600 border border-slate-200 hover:bg-slate-50 transition">
          <Download size={14} /> Export
        </button>
        <div className="relative">
          <button
            onClick={() => setNotificationsOpen((current) => !current)}
            className="relative w-9 h-9 flex items-center justify-center rounded-lg text-slate-500 hover:bg-slate-50 border border-slate-200 transition"
            aria-label="Open notifications"
          >
            <Bell size={16} />
            {unreadCount > 0 && (
              <span className="absolute -right-1 -top-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-red-500 px-1 text-[9px] font-bold text-white">{unreadCount}</span>
            )}
          </button>
          {notificationsOpen && (
            <div className="absolute right-0 mt-2 w-[380px] max-w-[calc(100vw-2rem)] overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xl">
              <div className="flex items-center justify-between border-b border-slate-100 px-4 py-3">
                <div>
                  <p className="text-sm font-bold text-slate-900">Smart Notifications</p>
                  <p className="text-[11px] text-slate-400">{unreadCount} unread · Connected to live workflows</p>
                </div>
                <button onClick={markAllNotificationsRead} className="inline-flex items-center gap-1 text-[11px] font-semibold text-blue-600 hover:text-blue-700">
                  <CheckCheck size={12} /> Mark all read
                </button>
              </div>
              <div className="border-b border-slate-100 p-3">
                <div className="relative">
                  <Search size={13} className="absolute left-2.5 top-1/2 -translate-y-1/2 text-slate-400" />
                  <input
                    value={notificationQuery}
                    onChange={(event) => setNotificationQuery(event.target.value)}
                    placeholder="Search notifications"
                    className="w-full rounded-lg border border-slate-200 bg-slate-50 py-2 pl-8 pr-3 text-xs outline-none focus:border-blue-400"
                  />
                </div>
                <div className="mt-2 flex gap-1.5">
                  {(["All", "Unread"] as const).map((filter) => (
                    <button
                      key={filter}
                      onClick={() => setNotificationFilter(filter)}
                      className={`rounded-lg px-2.5 py-1 text-[11px] font-semibold ${notificationFilter === filter ? "bg-blue-600 text-white" : "bg-slate-100 text-slate-500"}`}
                    >
                      {filter}
                    </button>
                  ))}
                </div>
              </div>
              <div className="max-h-[420px] overflow-y-auto">
                {filteredNotifications.map((notification) => (
                  <div
                    key={notification.id}
                    onClick={() => openNotification(notification)}
                    onKeyDown={(event) => { if (event.key === "Enter") openNotification(notification); }}
                    role="button"
                    tabIndex={0}
                    className={`relative flex w-full gap-3 border-b border-slate-50 px-4 py-3 text-left transition hover:bg-slate-50 ${notification.read ? "bg-white" : "bg-blue-50/40"}`}
                  >
                    <span className={`mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg ${notification.priority === "High" ? "bg-red-50 text-red-600" : notification.priority === "Medium" ? "bg-amber-50 text-amber-600" : "bg-blue-50 text-blue-600"}`}>
                      <AlertTriangle size={14} />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="flex items-center gap-2">
                        <span className="truncate text-xs font-semibold text-slate-800">{notification.title}</span>
                        {!notification.read && <span className="h-1.5 w-1.5 rounded-full bg-blue-500" />}
                      </span>
                      <span className="mt-1 block text-[11px] leading-relaxed text-slate-500">{notification.message}</span>
                      <span className="mt-1 block text-[10px] text-slate-400">{relativeTime(notification.createdAt)} · {notification.priority} priority</span>
                    </span>
                    <button
                      type="button"
                      onClick={(event) => {
                        event.stopPropagation();
                        dismissNotification(notification.id);
                      }}
                      className="mt-0.5 text-slate-300 hover:text-slate-500"
                      aria-label={`Dismiss ${notification.title}`}
                    >
                      <X size={13} />
                    </button>
                  </div>
                ))}
                {filteredNotifications.length === 0 && <p className="px-4 py-10 text-center text-xs text-slate-400">No notifications match this view.</p>}
              </div>
            </div>
          )}
        </div>
        <div className="flex items-center gap-2.5 pl-2 sm:border-l border-slate-200">
          <span className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-600 to-teal-600 flex items-center justify-center text-xs font-semibold text-white">
            ST
          </span>
          <div className="hidden md:block leading-tight">
            <p className="text-sm font-medium text-slate-800">Sarah Thomas</p>
            <p className="text-xs text-slate-400">Relationship Manager</p>
          </div>
        </div>
      </div>
    </header>
  );
}

function notificationRoute(notification: { customerId?: string; title: string; message: string }): string {
  if (notification.customerId) return `/customer-360?id=${notification.customerId}`;
  const text = `${notification.title} ${notification.message}`.toLowerCase();
  if (text.includes("report")) return "/reports";
  if (text.includes("underwrit") || text.includes("approv") || text.includes("document") || text.includes("credit")) return "/underwriting";
  if (text.includes("branch") || text.includes("analytic") || text.includes("revenue")) return "/analytics";
  if (text.includes("offer") || text.includes("action") || text.includes("follow")) return "/next-best-action";
  if (text.includes("opportunit") || text.includes("lead")) return "/opportunity-hub";
  return "/";
}

function relativeTime(value: string): string {
  const minutes = Math.max(0, Math.round((Date.now() - new Date(value).getTime()) / 60_000));
  if (minutes < 1) return "now";
  if (minutes < 60) return `${minutes} min ago`;
  const hours = Math.round(minutes / 60);
  return hours < 24 ? `${hours} hr ago` : `${Math.round(hours / 24)} day ago`;
}
