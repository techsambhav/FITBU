"use client";

import { motion } from "framer-motion";
import { useCountUp } from "@/lib/hooks";
import { cn } from "@/lib/utils";

export function ProgressRing({
  percent,
  size = 168,
  stroke = 12,
  color = "#e11d33",
  trackColor = "rgba(255,255,255,0.07)",
  glow = true,
  className,
  children,
  label,
  valueText,
}: {
  percent: number;
  size?: number;
  stroke?: number;
  color?: string;
  trackColor?: string;
  glow?: boolean;
  className?: string;
  children?: React.ReactNode;
  label?: string;
  valueText?: string;
}) {
  const r = (size - stroke) / 2;
  const c = 2 * Math.PI * r;
  const pct = Math.max(0, Math.min(100, percent));
  const animated = useCountUp(pct, 1.3);
  const offset = c - (animated / 100) * c;
  const gid = `grad-${Math.round(size)}-${color.replace(/[^a-z0-9]/gi, "")}`;

  return (
    <div className={cn("relative inline-grid place-items-center", className)} style={{ width: size, height: size }}>
      <svg width={size} height={size} className="-rotate-90">
        <defs>
          <linearGradient id={gid} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor={color} stopOpacity="0.6" />
            <stop offset="100%" stopColor={color} />
          </linearGradient>
        </defs>
        <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke={trackColor} strokeWidth={stroke} />
        <motion.circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          fill="none"
          stroke={`url(#${gid})`}
          strokeWidth={stroke}
          strokeLinecap="round"
          strokeDasharray={c}
          strokeDashoffset={offset}
          style={glow ? { filter: `drop-shadow(0 0 10px ${color}66)` } : undefined}
        />
      </svg>
      <div className="absolute inset-0 grid place-items-center text-center">
        {children ?? (
          <div>
            <div className="tabular text-3xl font-semibold leading-none text-fg">
              {valueText ?? `${Math.round(animated)}%`}
            </div>
            {label && <div className="mt-1 text-[11px] uppercase tracking-widest text-fg-faint">{label}</div>}
          </div>
        )}
      </div>
    </div>
  );
}
