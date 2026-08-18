import { useEffect, useMemo, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  BarChart3,
  Building2,
  FileText,
  LayoutGrid,
  Search,
  Settings as SettingsIcon,
  ShieldCheck,
  Sparkles,
  Target,
  UserRound,
  Users,
  Zap,
  type LucideIcon,
} from "lucide-react";
import { customers } from "../../data/customers";
import { initials } from "../../utils/format";
import { useAssistantControl } from "../../hooks/useAssistantControl";

interface Command {
  id: string;
  label: string;
  hint?: string;
  icon: LucideIcon;
  group: string;
  keywords?: string;
  run: () => void;
}

const RECENT_KEY = "finsight-command-recent";

function loadRecent(): string[] {
  try {
    const raw = localStorage.getItem(RECENT_KEY);
    return raw ? (JSON.parse(raw) as string[]) : [];
  } catch {
    return [];
  }
}

export function CommandPalette({ open, onClose }: { open: boolean; onClose: () => void }) {
  const navigate = useNavigate();
  const { openAssistant } = useAssistantControl();
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);
  const [recent, setRecent] = useState<string[]>(loadRecent);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (open) {
      setQuery("");
      setActiveIndex(0);
      setRecent(loadRecent());
      window.requestAnimationFrame(() => inputRef.current?.focus());
    }
  }, [open]);

  function rememberQuery(value: string) {
    if (!value.trim()) return;
    const next = [value, ...recent.filter((item) => item !== value)].slice(0, 6);
    setRecent(next);
    try {
      localStorage.setItem(RECENT_KEY, JSON.stringify(next));
    } catch {
      /* ignore storage errors */
    }
  }

  function act(run: () => void, remember?: string) {
    if (remember) rememberQuery(remember);
    onClose();
    run();
  }

  const commands = useMemo<Command[]>(() => {
    const navCommands: Command[] = [
      { id: "nav-home", label: "Lending Command Center", icon: LayoutGrid, group: "Navigate", run: () => navigate("/") },
      { id: "nav-customer", label: "Customer 360", icon: Users, group: "Navigate", run: () => navigate("/customer-360") },
      { id: "nav-opportunity", label: "Opportunity Hub", icon: Target, group: "Navigate", run: () => navigate("/opportunity-hub") },
      { id: "nav-nba", label: "Next Best Action", icon: Zap, group: "Navigate", run: () => navigate("/next-best-action") },
      { id: "nav-underwriting", label: "Underwriting", icon: ShieldCheck, group: "Navigate", run: () => navigate("/underwriting") },
      { id: "nav-analytics", label: "Analytics", icon: BarChart3, group: "Navigate", run: () => navigate("/analytics") },
      { id: "nav-reports", label: "Reports", icon: FileText, group: "Navigate", run: () => navigate("/reports") },
      { id: "nav-settings", label: "Settings", icon: SettingsIcon, group: "Navigate", run: () => navigate("/settings") },
    ];

    const actionCommands: Command[] = [
      { id: "ai-summary", label: "Ask AI: summarize today's opportunities", icon: Sparkles, group: "AI Commands", keywords: "assistant copilot summary", run: () => openAssistant("Summarize today's opportunities.") },
      { id: "ai-contact", label: "Ask AI: who should I contact today?", icon: Sparkles, group: "AI Commands", keywords: "assistant copilot", run: () => openAssistant("Which customer should I contact today?") },
      { id: "ai-report", label: "Ask AI: create a weekly RM report", icon: Sparkles, group: "AI Commands", keywords: "assistant copilot report", run: () => openAssistant("Create a weekly RM report.") },
      { id: "gen-offer", label: "Generate an offer", icon: FileText, group: "AI Commands", keywords: "offer studio proposal", run: () => navigate("/next-best-action") },
      { id: "open-report-center", label: "Open Report Center", icon: FileText, group: "AI Commands", keywords: "reports export", run: () => navigate("/reports") },
    ];

    const branchNames = [...new Set(customers.map((customer) => customer.branch))];
    const branchCommands: Command[] = branchNames.map((branch) => ({
      id: `branch-${branch}`,
      label: branch,
      hint: "Branch",
      icon: Building2,
      group: "Branches",
      keywords: "branch",
      run: () => navigate(`/analytics?branch=${encodeURIComponent(branch)}`),
    }));

    const rmNames = [...new Set(customers.map((customer) => customer.relationshipManager))];
    const rmCommands: Command[] = rmNames.map((rm) => ({
      id: `rm-${rm}`,
      label: rm,
      hint: "Relationship Manager",
      icon: UserRound,
      group: "Relationship Managers",
      keywords: "rm relationship manager",
      run: () => navigate(`/next-best-action?rm=${encodeURIComponent(rm)}`),
    }));

    const customerCommands: Command[] = customers.map((customer) => ({
      id: `customer-${customer.id}`,
      label: customer.name,
      hint: `${customer.city} · ${customer.recommendedProduct}`,
      icon: UserRound,
      group: "Customers",
      keywords: `${customer.branch} ${customer.relationshipManager} ${customer.occupation} customer`,
      run: () => navigate(`/customer-360?id=${customer.id}`),
    }));

    return [...navCommands, ...actionCommands, ...customerCommands, ...branchCommands, ...rmCommands];
  }, [navigate, openAssistant]);

  const normalized = query.trim().toLowerCase();
  const results = useMemo(() => {
    if (!normalized) {
      return commands.filter((command) => command.group === "Navigate" || command.group === "AI Commands");
    }
    return commands
      .filter((command) => `${command.label} ${command.hint ?? ""} ${command.keywords ?? ""}`.toLowerCase().includes(normalized))
      .slice(0, 40);
  }, [commands, normalized]);

  useEffect(() => {
    setActiveIndex(0);
  }, [normalized]);

  const grouped = useMemo(() => {
    const map = new Map<string, Command[]>();
    results.forEach((command) => {
      const list = map.get(command.group) ?? [];
      list.push(command);
      map.set(command.group, list);
    });
    return [...map.entries()];
  }, [results]);

  if (!open) return null;

  function handleKeyDown(event: React.KeyboardEvent) {
    if (event.key === "ArrowDown") {
      event.preventDefault();
      setActiveIndex((current) => Math.min(current + 1, results.length - 1));
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      setActiveIndex((current) => Math.max(current - 1, 0));
    } else if (event.key === "Enter") {
      event.preventDefault();
      const command = results[activeIndex];
      if (command) act(command.run, query);
    } else if (event.key === "Escape") {
      event.preventDefault();
      onClose();
    }
  }

  let runningIndex = -1;

  return (
    <div className="fixed inset-0 z-[80] flex items-start justify-center px-4 pt-[12vh]" role="dialog" aria-modal="true" aria-label="Command palette">
      <button className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm" aria-label="Close command palette" onClick={onClose} />
      <div className="relative w-full max-w-xl overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl">
        <div className="flex items-center gap-2.5 border-b border-slate-100 px-4">
          <Search size={17} className="text-slate-400" />
          <input
            ref={inputRef}
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Search customers, branches, RMs, reports, or run a command…"
            className="w-full bg-transparent py-3.5 text-sm text-slate-700 outline-none placeholder:text-slate-400"
          />
          <kbd className="hidden rounded border border-slate-200 px-1.5 py-0.5 text-[10px] font-semibold text-slate-400 sm:block">Esc</kbd>
        </div>

        <div className="max-h-[52vh] overflow-y-auto p-2">
          {!normalized && recent.length > 0 && (
            <div className="mb-1">
              <p className="px-2 py-1.5 text-[10px] font-semibold uppercase tracking-wide text-slate-400">Recent searches</p>
              <div className="flex flex-wrap gap-1.5 px-2 pb-2">
                {recent.map((item) => (
                  <button
                    key={item}
                    onClick={() => setQuery(item)}
                    className="rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs text-slate-600 transition hover:border-blue-300 hover:bg-blue-50"
                  >
                    {item}
                  </button>
                ))}
              </div>
            </div>
          )}

          {grouped.map(([group, groupCommands]) => (
            <div key={group} className="mb-1">
              <p className="px-2 py-1.5 text-[10px] font-semibold uppercase tracking-wide text-slate-400">{group}</p>
              {groupCommands.map((command) => {
                runningIndex += 1;
                const index = runningIndex;
                const active = index === activeIndex;
                const Icon = command.icon;
                const isCustomer = command.id.startsWith("customer-");
                const customer = isCustomer ? customers.find((item) => `customer-${item.id}` === command.id) : undefined;
                return (
                  <button
                    key={command.id}
                    onMouseEnter={() => setActiveIndex(index)}
                    onClick={() => act(command.run, query)}
                    className={`flex w-full items-center gap-3 rounded-lg px-2.5 py-2 text-left transition ${active ? "bg-blue-50 text-blue-700" : "text-slate-600 hover:bg-slate-50"}`}
                  >
                    {customer ? (
                      <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-[10px] font-semibold text-white" style={{ background: customer.avatarColor }}>
                        {initials(customer.name)}
                      </span>
                    ) : (
                      <span className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-lg ${active ? "bg-blue-100 text-blue-700" : "bg-slate-100 text-slate-500"}`}>
                        <Icon size={14} />
                      </span>
                    )}
                    <span className="flex-1 truncate text-sm font-medium">{command.label}</span>
                    {command.hint && <span className="shrink-0 text-[11px] text-slate-400">{command.hint}</span>}
                  </button>
                );
              })}
            </div>
          ))}

          {results.length === 0 && (
            <p className="px-3 py-10 text-center text-sm text-slate-400">No matches for "{query}".</p>
          )}
        </div>

        <div className="flex items-center justify-between border-t border-slate-100 px-4 py-2 text-[11px] text-slate-400">
          <span className="flex items-center gap-1.5"><Sparkles size={12} className="text-blue-500" /> Command palette</span>
          <span>↑↓ navigate · ↵ select · Esc close</span>
        </div>
      </div>
    </div>
  );
}
