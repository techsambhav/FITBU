"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

/** Small status pill (crowd level, tags). */
export function Pill({
  children,
  color,
  className,
  dot = true,
}: {
  children: React.ReactNode;
  color?: string;
  className?: string;
  dot?: boolean;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs font-medium",
        className,
      )}
      style={
        color
          ? { color, borderColor: `${color}44`, background: `${color}14` }
          : undefined
      }
    >
      {dot && color && (
        <span className="relative flex h-1.5 w-1.5">
          <span
            className="absolute inline-flex h-full w-full rounded-full opacity-60"
            style={{ background: color, animation: "pulse-ring 2.5s ease-out infinite" }}
          />
          <span className="relative inline-flex h-1.5 w-1.5 rounded-full" style={{ background: color }} />
        </span>
      )}
      {children}
    </span>
  );
}

/** Thin labeled progress bar (macros, goals). */
export function Meter({
  value,
  max,
  color = "#e11d33",
  className,
  height = 8,
}: {
  value: number;
  max: number;
  color?: string;
  className?: string;
  height?: number;
}) {
  const pct = Math.max(0, Math.min(100, (value / max) * 100));
  return (
    <div
      className={cn("w-full overflow-hidden rounded-full bg-white/[0.06]", className)}
      style={{ height }}
    >
      <motion.div
        initial={{ width: 0 }}
        whileInView={{ width: `${pct}%` }}
        viewport={{ once: true }}
        transition={{ type: "spring", stiffness: 90, damping: 20, delay: 0.1 }}
        className="h-full rounded-full"
        style={{
          background: `linear-gradient(90deg, ${color}99, ${color})`,
          boxShadow: `0 0 12px ${color}66`,
        }}
      />
    </div>
  );
}

export function SectionHeader({
  title,
  action,
  className,
}: {
  title: string;
  action?: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={cn("mb-3 flex items-end justify-between px-1", className)}>
      <h2 className="text-[13px] font-medium uppercase tracking-[0.2em] text-fg-faint">
        {title}
      </h2>
      {action}
    </div>
  );
}

/** Small labeled stat block. */
export function MiniStat({
  label,
  children,
  accent,
}: {
  label: string;
  children: React.ReactNode;
  accent?: string;
}) {
  return (
    <div className="flex flex-col">
      <span className="text-[11px] uppercase tracking-widest text-fg-faint">{label}</span>
      <span className="mt-1 text-lg font-semibold" style={accent ? { color: accent } : undefined}>
        {children}
      </span>
    </div>
  );
}
