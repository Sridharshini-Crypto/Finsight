import { NavLink } from "react-router-dom";
import {
  LayoutGrid,
  Users,
  Target,
  ShieldCheck,
  BarChart3,
  FileText,
  Settings as SettingsIcon,
  Radar,
  Zap,
} from "lucide-react";
import clsx from "clsx";

const navItems = [
  { to: "/", label: "Lending Command Center", icon: LayoutGrid },
  { to: "/customer-360", label: "Customer 360", icon: Users },
  { to: "/opportunity-hub", label: "Opportunity Hub", icon: Target },
  { to: "/next-best-action", label: "Next Best Action", icon: Zap },
  { to: "/underwriting", label: "Underwriting", icon: ShieldCheck },
  { to: "/analytics", label: "Analytics", icon: BarChart3 },
  { to: "/reports", label: "Reports", icon: FileText },
  { to: "/settings", label: "Settings", icon: SettingsIcon },
];

export function Sidebar() {
  return (
    <aside className="hidden lg:flex flex-col w-64 shrink-0 h-screen sticky top-0 bg-white border-r border-slate-200">
      <div className="h-16 flex items-center gap-2.5 px-6 border-b border-slate-200">
        <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-600 to-teal-600 flex items-center justify-center shrink-0">
          <Radar className="w-4.5 h-4.5 text-white" size={18} strokeWidth={2.25} />
        </div>
        <span className="font-bold text-slate-900 text-[17px] tracking-tight">FinSight</span>
      </div>

      <nav className="flex-1 overflow-y-auto py-4 px-3 space-y-1">
        <p className="px-3 text-[11px] font-semibold uppercase tracking-wider text-slate-400 mb-2">Navigation</p>
        {navItems.map(({ to, label, icon: Icon }) => (
          <NavLink
            key={to}
            to={to}
            end={to === "/"}
            className={({ isActive }) =>
              clsx(
                "flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-colors",
                isActive
                  ? "bg-blue-50 text-blue-700"
                  : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
              )
            }
          >
            {({ isActive }) => (
              <>
                <Icon size={17.5} strokeWidth={2} className={isActive ? "text-blue-600" : "text-slate-400"} />
                <span>{label}</span>
              </>
            )}
          </NavLink>
        ))}
      </nav>

      <div className="p-4 border-t border-slate-200">
        <div className="rounded-xl bg-slate-50 border border-slate-200 p-3.5">
          <p className="text-xs font-semibold text-slate-700">Northbridge Bank Pilot</p>
          <p className="text-[11px] text-slate-500 mt-1 leading-relaxed">Retail Lending Division · v2.4 Enterprise</p>
        </div>
      </div>
    </aside>
  );
}
