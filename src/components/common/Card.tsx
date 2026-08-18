import type { ReactNode, HTMLAttributes } from "react";
import clsx from "clsx";

interface CardProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode;
  className?: string;
  padded?: boolean;
  hover?: boolean;
}

export function Card({ children, className, padded = true, hover = false, ...rest }: CardProps) {
  return (
    <div
      className={clsx(
        "bg-white rounded-2xl border border-slate-200",
        "shadow-[0_1px_2px_rgba(15,23,42,0.04),0_4px_16px_rgba(15,23,42,0.04)]",
        hover && "transition-all duration-200 hover:shadow-[0_2px_4px_rgba(15,23,42,0.06),0_12px_32px_rgba(15,23,42,0.08)] hover:-translate-y-0.5",
        padded && "p-6",
        className
      )}
      {...rest}
    >
      {children}
    </div>
  );
}

export function CardHeader({ title, subtitle, action }: { title: string; subtitle?: string; action?: ReactNode }) {
  return (
    <div className="flex items-start justify-between mb-5">
      <div>
        <h3 className="text-[15px] font-semibold text-slate-900 tracking-tight">{title}</h3>
        {subtitle && <p className="text-sm text-slate-500 mt-0.5">{subtitle}</p>}
      </div>
      {action}
    </div>
  );
}
