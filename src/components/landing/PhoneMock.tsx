"use client";

import { motion } from "framer-motion";
import { Flame, Users, Sparkles } from "lucide-react";
import { ProgressRing } from "@/components/ui/ProgressRing";
import { EASE } from "@/lib/utils";

export function PhoneMock() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40, rotateX: 12 }}
      animate={{ opacity: 1, y: 0, rotateX: 0 }}
      transition={{ duration: 0.9, ease: EASE, delay: 0.2 }}
      style={{ perspective: 1200 }}
      className="relative mx-auto w-[300px]"
    >
      <motion.div
        animate={{ y: [0, -12, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        className="glass-hi relative rounded-[42px] border border-line-hi p-3 shadow-[0_40px_120px_-30px_rgba(225,29,51,0.5)]"
      >
        <div className="overflow-hidden rounded-[34px] bg-ink-soft p-5">
          {/* status row */}
          <div className="flex items-center justify-between">
            <div>
              <div className="text-[10px] uppercase tracking-widest text-fg-faint">Good evening</div>
              <div className="text-base font-semibold">Sambhav</div>
            </div>
            <span className="flex items-center gap-1 rounded-full border border-line bg-white/[0.04] px-2.5 py-1 text-xs font-semibold">
              <Flame className="h-3.5 w-3.5 text-ember" /> 12
            </span>
          </div>

          {/* occupancy ring */}
          <div className="mt-5 flex flex-col items-center">
            <ProgressRing percent={24} size={150} stroke={12} color="#34d399">
              <div className="text-center">
                <div className="tabular text-4xl font-bold">24%</div>
                <div className="text-[10px] uppercase tracking-widest text-fg-faint">Sports Complex</div>
              </div>
            </ProgressRing>
            <div className="mt-3 flex items-center gap-1.5 text-sm text-good">
              <Users className="h-4 w-4" /> 17 inside · No wait
            </div>
          </div>

          {/* recommendation */}
          <div className="mt-5 flex items-center gap-2.5 rounded-2xl bg-gradient-to-r from-crimson/15 to-transparent p-3">
            <Sparkles className="h-4 w-4 shrink-0 text-crimson-soft" />
            <p className="text-[11px] leading-tight text-fg-dim">
              <span className="font-semibold text-fg">Go now.</span> Crowd jumps after 6 PM.
            </p>
          </div>

          {/* mini stats */}
          <div className="mt-3 grid grid-cols-3 gap-2">
            {[
              { l: "Protein", v: "96g", c: "#e11d33" },
              { l: "Water", v: "6/10", c: "#38bdf8" },
              { l: "Score", v: "75", c: "#34d399" },
            ].map((s) => (
              <div key={s.l} className="rounded-xl border border-line bg-white/[0.03] p-2 text-center">
                <div className="tabular text-sm font-semibold" style={{ color: s.c }}>{s.v}</div>
                <div className="text-[9px] uppercase tracking-widest text-fg-faint">{s.l}</div>
              </div>
            ))}
          </div>
        </div>
      </motion.div>

      {/* floating badges */}
      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
        className="glass-hi absolute -left-14 top-24 hidden rounded-2xl px-3.5 py-2.5 sm:block"
      >
        <div className="text-[10px] uppercase tracking-widest text-fg-faint">Live now</div>
        <div className="tabular text-sm font-semibold text-good">D6 · 12%</div>
      </motion.div>
      <motion.div
        animate={{ y: [0, -10, 0] }}
        transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
        className="glass-hi absolute -right-12 bottom-28 hidden rounded-2xl px-3.5 py-2.5 sm:block"
      >
        <div className="text-[10px] uppercase tracking-widest text-fg-faint">Best time</div>
        <div className="tabular text-sm font-semibold text-crimson-soft">2:20 PM</div>
      </motion.div>
    </motion.div>
  );
}
