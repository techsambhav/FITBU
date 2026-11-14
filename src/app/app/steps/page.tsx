"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Footprints, MapPin, Flame, TrendingUp, TrendingDown, Activity, Plus, Check, Building2, Smartphone } from "lucide-react";
import { Card } from "@/components/ui/Card";
import { ProgressRing } from "@/components/ui/ProgressRing";
import { SectionHeader, Meter } from "@/components/ui/Bits";
import { AnimatedNumber } from "@/components/ui/AnimatedNumber";
import { GlitchText } from "@/components/fx/GlitchText";
import { StepsChart } from "@/components/charts/StepsChart";
import {
  STEPS_TODAY, HOSTEL_WAR, YOUR_HOSTEL, CAMPUS_KM_TODAY, CAMPUS_STUDENTS_MOVING,
} from "@/lib/mock/steps";
import { cn } from "@/lib/utils";

export default function StepsPage() {
  const [connected, setConnected] = useState(false);
  const pct = Math.round((STEPS_TODAY.steps / STEPS_TODAY.goal) * 100);

  return (
    <div className="space-y-7">
      <div>
        <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.25em] text-fg-faint">
          <Activity className="h-3.5 w-3.5 text-crimson-soft" /> Movement
        </p>
        <h1 className="mt-2 text-4xl uppercase leading-none sm:text-5xl">
          Step <GlitchText text="War" className="text-crimson-gradient blood-glow" />
        </h1>
        <p className="mt-2 text-sm text-fg-dim">
          Track every step across campus. Your hostel vs the rest — who moves most wins.
        </p>
      </div>

      {/* Connect banner */}
      {!connected && (
        <motion.button
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          onClick={() => setConnected(true)}
          className="glass-hi flex w-full items-center gap-3 rounded-[22px] p-4 text-left"
        >
          <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-crimson/15 text-crimson-soft">
            <Smartphone className="h-5 w-5" />
          </span>
          <div className="min-w-0 flex-1">
            <div className="text-sm font-semibold">Connect Apple Health / Google Fit</div>
            <div className="text-xs text-fg-dim">Auto-sync steps, distance, heart rate & sleep.</div>
          </div>
          <span className="rounded-xl bg-gradient-to-b from-crimson-soft to-crimson px-4 py-2 text-sm font-semibold text-white">Connect</span>
        </motion.button>
      )}
      {connected && (
        <div className="flex items-center gap-2 rounded-[18px] border border-good/30 bg-good/10 px-4 py-2.5 text-sm text-good">
          <Check className="h-4 w-4" /> Health synced · updating live
        </div>
      )}

      {/* Today ring + stats */}
      <Card className="p-6">
        <div className="flex flex-col items-center gap-6 sm:flex-row sm:gap-8">
          <ProgressRing percent={pct} size={188} stroke={14} color="#34d399">
            <div className="text-center">
              <Footprints className="mx-auto h-5 w-5 text-good" />
              <div className="tabular mt-1 text-4xl font-bold leading-none">
                <AnimatedNumber value={STEPS_TODAY.steps} />
              </div>
              <div className="text-[11px] uppercase tracking-widest text-fg-faint">/ {STEPS_TODAY.goal.toLocaleString("en-IN")} steps</div>
            </div>
          </ProgressRing>
          <div className="grid flex-1 grid-cols-2 gap-3">
            <Metric icon={<MapPin className="h-4 w-4" />} label="Distance" value={<><AnimatedNumber value={STEPS_TODAY.distanceKm} decimals={1} /> km</>} color="#38bdf8" />
            <Metric icon={<Flame className="h-4 w-4" />} label="Calories" value={<AnimatedNumber value={STEPS_TODAY.calories} />} color="#ff6a3d" />
            <Metric icon={<Building2 className="h-4 w-4" />} label="Floors" value={<AnimatedNumber value={STEPS_TODAY.floors} />} color="#a78bfa" />
            <Metric icon={<Activity className="h-4 w-4" />} label="Active min" value={<AnimatedNumber value={STEPS_TODAY.activeMin} />} color="#34d399" />
          </div>
        </div>
      </Card>

      {/* Campus collective */}
      <Card glow className="relative overflow-hidden p-5">
        <div className="pointer-events-none absolute -right-10 -top-10 h-40 w-40 rounded-full bg-crimson/20 blur-3xl" />
        <div className="relative flex flex-wrap items-center justify-between gap-4">
          <div>
            <div className="text-xs uppercase tracking-widest text-fg-faint">Bennett walked today</div>
            <div className="tabular text-4xl font-bold text-gradient blood-glow sm:text-5xl">
              <AnimatedNumber value={CAMPUS_KM_TODAY} /> km
            </div>
            <div className="mt-1 text-xs text-fg-dim">
              by <span className="text-fg">{CAMPUS_STUDENTS_MOVING.toLocaleString("en-IN")}</span> students on the move
            </div>
          </div>
          <div className="text-right text-sm text-fg-dim">
            🌍 That&apos;s <span className="font-semibold text-fg">1.2×</span><br />around a marathon city
          </div>
        </div>
      </Card>

      {/* Weekly */}
      <Card className="p-5">
        <SectionHeader title="This Week" action={<span className="text-xs text-fg-faint">Avg 8,717 / day</span>} />
        <StepsChart />
      </Card>

      {/* Hostel war */}
      <section>
        <SectionHeader title="Inter-Hostel Step War · Today" action={<span className="text-xs text-fg-faint">avg steps / student</span>} />
        <Card className="divide-y divide-line p-0">
          {HOSTEL_WAR.map((h, i) => {
            const you = h.hostel === YOUR_HOSTEL;
            const top = HOSTEL_WAR[0].avgSteps;
            return (
              <motion.div
                key={h.hostel}
                initial={{ opacity: 0, x: -12 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                className={cn("flex items-center gap-3 px-4 py-3.5", you && "bg-crimson/[0.08]")}
              >
                <span className="tabular w-6 text-center text-sm font-bold text-fg-dim">{i + 1}</span>
                <span className={cn("grid h-10 w-10 shrink-0 place-items-center rounded-xl text-sm font-bold", you ? "bg-gradient-to-br from-crimson-soft to-crimson-deep text-white" : "bg-white/[0.06] text-fg-dim")}>
                  {h.hostel}
                </span>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-semibold">{h.hostel} Hostel</span>
                    {you && <span className="rounded-full bg-crimson px-2 py-0.5 text-[9px] font-bold uppercase tracking-wider text-white">You</span>}
                  </div>
                  <Meter className="mt-1.5 max-w-[200px]" value={h.avgSteps} max={top} color={you ? "#e11d33" : "#34d399"} height={5} />
                </div>
                <div className="text-right">
                  <div className="tabular text-sm font-bold">{h.avgSteps.toLocaleString("en-IN")}</div>
                  <div className={cn("flex items-center justify-end gap-0.5 text-[11px]", h.up ? "text-good" : "text-fg-faint")}>
                    {h.up ? <TrendingUp className="h-3 w-3" /> : <TrendingDown className="h-3 w-3" />} {h.members}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </Card>
        <p className="mt-3 flex items-center gap-2 px-1 text-xs text-fg-faint">
          <Plus className="h-3.5 w-3.5 text-crimson-soft" /> D4 is <span className="text-fg">1,120 steps/student</span> behind D3 — a 15-min evening walk flips it. 🏃
        </p>
      </section>
    </div>
  );
}

function Metric({ icon, label, value, color }: { icon: React.ReactNode; label: string; value: React.ReactNode; color: string }) {
  return (
    <div className="rounded-2xl border border-line bg-white/[0.02] p-3.5">
      <span className="grid h-9 w-9 place-items-center rounded-xl" style={{ background: `${color}1a`, color }}>{icon}</span>
      <div className="mt-2.5 text-lg font-bold">{value}</div>
      <div className="text-[11px] text-fg-faint">{label}</div>
    </div>
  );
}
