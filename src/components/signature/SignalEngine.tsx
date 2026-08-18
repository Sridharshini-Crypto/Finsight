import { motion } from "framer-motion";
import type { ScoreBreakdown } from "../../types";

const RING_CONFIG: { key: keyof ScoreBreakdown; label: string; color: string }[] = [
  { key: "intent", label: "Intent", color: "#2563EB" },
  { key: "need", label: "Need", color: "#0F766E" },
  { key: "capacity", label: "Capacity", color: "#14B8A6" },
  { key: "timing", label: "Timing", color: "#F59E0B" },
  { key: "trust", label: "Trust", color: "#7C3AED" },
];

export function SignalEngine({ scores, size = 260 }: { scores: ScoreBreakdown; size?: number }) {
  const avg = Math.round((scores.intent + scores.need + scores.capacity + scores.timing + scores.trust) / 5);
  const isStrong = avg >= 80;
  const center = size / 2;
  const strokeBase = size * 0.028;

  return (
    <div className="flex flex-col items-center">
      <div className="relative" style={{ width: size, height: size }}>
        <svg width={size} height={size} className="-rotate-90">
          {RING_CONFIG.map((ring, i) => {
            const radius = center - strokeBase - i * (size * 0.082);
            const circumference = 2 * Math.PI * radius;
            const value = scores[ring.key];
            const offset = circumference - (value / 100) * circumference;
            return (
              <g key={ring.key}>
                <circle cx={center} cy={center} r={radius} stroke="#F1F5F9" strokeWidth={strokeBase} fill="none" />
                <motion.circle
                  cx={center}
                  cy={center}
                  r={radius}
                  stroke={ring.color}
                  strokeWidth={strokeBase}
                  strokeLinecap="round"
                  fill="none"
                  strokeDasharray={circumference}
                  initial={{ strokeDashoffset: circumference }}
                  animate={{ strokeDashoffset: offset }}
                  transition={{ duration: 1.2, delay: i * 0.12, ease: "easeOut" }}
                />
              </g>
            );
          })}
        </svg>

        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <motion.div
            className={isStrong ? "animate-pulse-glow" : ""}
            style={{
              width: size * 0.32,
              height: size * 0.32,
              borderRadius: "9999px",
              background: isStrong
                ? "radial-gradient(circle, rgba(37,99,235,0.28) 0%, rgba(20,184,166,0.14) 60%, transparent 80%)"
                : "radial-gradient(circle, rgba(37,99,235,0.12) 0%, transparent 75%)",
            }}
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.8 }}
          />
          <div className="absolute flex flex-col items-center">
            <span className="text-3xl font-bold text-slate-900 tabular-nums">{avg}</span>
            <span className="text-[11px] font-medium text-slate-400 mt-0.5 tracking-wide">SIGNAL ENGINE™</span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-5 gap-3 mt-5 w-full max-w-sm">
        {RING_CONFIG.map((ring) => (
          <div key={ring.key} className="flex flex-col items-center gap-1">
            <span className="w-2 h-2 rounded-full" style={{ background: ring.color }} />
            <span className="text-[11px] text-slate-500">{ring.label}</span>
            <span className="text-xs font-semibold text-slate-800 tabular-nums">{scores[ring.key]}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
