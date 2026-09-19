"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Sparkles, ArrowRight } from "lucide-react";
import { useRecommendation } from "@/lib/live";
import { GYMS } from "@/lib/mock/gyms";

const toneColor: Record<string, string> = {
  great: "#34d399",
  ok: "#f59e0b",
  wait: "#fb7185",
};

export function AIRecommendation() {
  const rec = useRecommendation();
  const color = toneColor[rec.tone];
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ type: "spring", stiffness: 130, damping: 18 }}
    >
      <Link href="/app/gyms" className="block">
        <div className="glass-hi group relative overflow-hidden rounded-[28px] p-5">
          <div
            className="pointer-events-none absolute -right-10 top-1/2 h-40 w-40 -translate-y-1/2 rounded-full opacity-30 blur-3xl transition-opacity group-hover:opacity-50"
            style={{ background: `radial-gradient(circle, ${color}, transparent 70%)` }}
          />
          <div className="relative flex items-center gap-4">
            <span
              className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl"
              style={{ background: `${color}1f`, color }}
            >
              <Sparkles className="h-6 w-6" />
            </span>
            <div className="min-w-0 flex-1">
              <div className="flex items-center gap-2">
                <span className="text-[10px] font-semibold uppercase tracking-[0.2em]" style={{ color }}>
                  AI Recommendation
                </span>
                <span className="text-[10px] text-fg-faint">· {GYMS[rec.gymId].shortName}</span>
              </div>
              <div className="mt-1 text-base font-semibold leading-snug">{rec.title}</div>
              <div className="mt-0.5 line-clamp-2 text-sm text-fg-dim">{rec.detail}</div>
            </div>
            <ArrowRight className="h-5 w-5 shrink-0 text-fg-faint transition-transform group-hover:translate-x-1 group-hover:text-fg" />
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
