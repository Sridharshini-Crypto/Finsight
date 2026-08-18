import type { ReactNode } from "react";
import clsx from "clsx";
import type { BadgeTone } from "../../utils/badgeTone";

const tones: Record<BadgeTone, string> = {
  blue: "bg-blue-50 text-blue-700 ring-1 ring-inset ring-blue-200",
  teal: "bg-teal-50 text-teal-700 ring-1 ring-inset ring-teal-200",
  green: "bg-emerald-50 text-emerald-700 ring-1 ring-inset ring-emerald-200",
  amber: "bg-amber-50 text-amber-700 ring-1 ring-inset ring-amber-200",
  red: "bg-red-50 text-red-700 ring-1 ring-inset ring-red-200",
  slate: "bg-slate-100 text-slate-600 ring-1 ring-inset ring-slate-200",
  violet: "bg-violet-50 text-violet-700 ring-1 ring-inset ring-violet-200",
  pink: "bg-pink-50 text-pink-700 ring-1 ring-inset ring-pink-200",
};

export function Badge({ tone = "slate", children, className }: { tone?: BadgeTone; children: ReactNode; className?: string }) {
  return (
    <span className={clsx("inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-medium whitespace-nowrap", tones[tone], className)}>
      {children}
    </span>
  );
}
