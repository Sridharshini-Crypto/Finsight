import { motion } from "framer-motion";
import { Activity, ArrowUpRight, Zap } from "lucide-react";
import { customers } from "../../data/customers";
import { useBankingPlatform } from "../../hooks/useBankingPlatform";
import { Card, CardHeader } from "./Card";

export function LiveActivityFeed({
  limit = 7,
  title = "Live Activity Center",
  compact = false,
}: {
  limit?: number;
  title?: string;
  compact?: boolean;
}) {
  const { events } = useBankingPlatform();

  return (
    <Card>
      <CardHeader
        title={title}
        subtitle="Real-time signals and workflow outcomes"
        action={<span className="flex items-center gap-1 text-[11px] font-medium text-emerald-600"><span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-500" /> Streaming</span>}
      />
      <div className="space-y-1">
        {events.slice(0, limit).map((event, index) => {
          const customer = customers.find((item) => item.id === event.customerId);
          return (
            <motion.div
              key={event.id}
              initial={index === 0 ? { opacity: 0, y: -8 } : false}
              animate={{ opacity: 1, y: 0 }}
              className="group rounded-xl p-2.5 transition hover:bg-slate-50"
            >
              <div className="flex gap-3">
                <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-blue-600">
                  {event.type.includes("LRS") ? <Zap size={14} /> : <Activity size={14} />}
                </span>
                <div className="min-w-0 flex-1">
                  <div className="flex items-start justify-between gap-2">
                    <p className="text-xs font-semibold text-slate-800">{customer?.name ?? "Portfolio"} · {event.title}</p>
                    <span className="shrink-0 text-[10px] text-slate-400">{relativeTime(event.createdAt)}</span>
                  </div>
                  <p className="mt-0.5 text-xs leading-relaxed text-slate-500">{event.description}</p>
                  {!compact && (
                    <>
                      <p className="mt-1.5 text-[11px] font-medium text-emerald-700">{event.impact}</p>
                      <div className="mt-2 flex flex-wrap gap-1">
                        {event.affectedModules.slice(0, 4).map((module) => (
                          <span key={module} className="inline-flex items-center gap-1 rounded-md bg-slate-100 px-1.5 py-0.5 text-[9px] font-medium text-slate-500">
                            {module} <ArrowUpRight size={8} />
                          </span>
                        ))}
                      </div>
                    </>
                  )}
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>
    </Card>
  );
}

function relativeTime(value: string): string {
  const minutes = Math.max(0, Math.round((Date.now() - new Date(value).getTime()) / 60_000));
  if (minutes < 1) return "now";
  if (minutes < 60) return `${minutes}m`;
  const hours = Math.round(minutes / 60);
  return hours < 24 ? `${hours}h` : `${Math.round(hours / 24)}d`;
}
