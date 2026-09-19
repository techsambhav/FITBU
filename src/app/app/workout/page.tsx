"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Dumbbell, Clock, Trophy, Timer, Repeat, Play, Flame, ChevronRight } from "lucide-react";
import { Card } from "@/components/ui/Card";
import { SectionHeader } from "@/components/ui/Bits";
import { AnimatedNumber } from "@/components/ui/AnimatedNumber";
import { WORKOUT_PLANS, WORKOUT_HISTORY } from "@/lib/mock/data";
import { GYMS } from "@/lib/mock/gyms";
import { formatDuration } from "@/lib/utils";

export default function WorkoutPage() {
  const [planId, setPlanId] = useState(WORKOUT_PLANS[0].id);
  const plan = WORKOUT_PLANS.find((p) => p.id === planId)!;
  const totalSets = plan.exercises.reduce((n, e) => n + e.sets, 0);
  const totalVolume = plan.exercises.reduce((n, e) => n + e.sets * e.reps * e.weightKg, 0);

  return (
    <div className="space-y-6">
      <div className="flex items-end justify-between">
        <div>
          <h1 className="text-3xl font-semibold tracking-tight">Workouts</h1>
          <p className="mt-1.5 text-sm text-fg-dim">Your plans, PRs and full training history.</p>
        </div>
        <Link
          href="/app/scan"
          className="hidden items-center gap-2 rounded-2xl bg-gradient-to-b from-crimson-soft to-crimson px-5 py-2.5 text-sm font-semibold text-white sm:flex"
        >
          <Play className="h-4 w-4" fill="currentColor" /> Start
        </Link>
      </div>

      {/* week summary */}
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        <SummaryTile icon={<Flame className="h-4 w-4" />} label="This week" value={<><AnimatedNumber value={5} /> sessions</>} color="#e11d33" />
        <SummaryTile icon={<Clock className="h-4 w-4" />} label="Avg. time" value="59 min" color="#ff6a3d" />
        <SummaryTile icon={<Dumbbell className="h-4 w-4" />} label="Volume" value={<><AnimatedNumber value={48} />k kg</>} color="#f59e0b" />
        <SummaryTile icon={<Trophy className="h-4 w-4" />} label="PRs this month" value={<AnimatedNumber value={3} />} color="#34d399" />
      </div>

      {/* plan selector */}
      <section>
        <SectionHeader title="Your Plans" />
        <div className="grid gap-3 sm:grid-cols-3">
          {WORKOUT_PLANS.map((p) => {
            const active = p.id === planId;
            return (
              <button
                key={p.id}
                onClick={() => setPlanId(p.id)}
                className={`relative overflow-hidden rounded-[24px] border p-4 text-left transition-all ${
                  active ? "border-line-hi bg-white/[0.05]" : "border-line bg-white/[0.02] hover:bg-white/[0.04]"
                }`}
              >
                <span className="grid h-10 w-10 place-items-center rounded-xl" style={{ background: `${p.accent}1a`, color: p.accent }}>
                  <Dumbbell className="h-5 w-5" />
                </span>
                <div className="mt-3 font-semibold">{p.name}</div>
                <div className="text-xs text-fg-dim">{p.focus}</div>
                <div className="mt-2 text-[11px] text-fg-faint">{p.exercises.length} exercises · ~{p.estMinutes} min</div>
                {active && (
                  <motion.span layoutId="plan-underline" className="absolute inset-x-0 bottom-0 h-0.5" style={{ background: p.accent }} />
                )}
              </button>
            );
          })}
        </div>
      </section>

      {/* plan detail */}
      <Card className="p-5">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-xl font-semibold">{plan.name}</h2>
            <p className="text-sm text-fg-dim">{plan.focus}</p>
          </div>
          <div className="flex gap-4 text-right">
            <div>
              <div className="tabular text-lg font-semibold" style={{ color: plan.accent }}>{totalSets}</div>
              <div className="text-[10px] uppercase tracking-widest text-fg-faint">Sets</div>
            </div>
            <div>
              <div className="tabular text-lg font-semibold">{(totalVolume / 1000).toFixed(1)}k</div>
              <div className="text-[10px] uppercase tracking-widest text-fg-faint">kg vol.</div>
            </div>
          </div>
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={plan.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="space-y-2"
          >
            {plan.exercises.map((ex, i) => (
              <motion.div
                key={ex.id}
                initial={{ opacity: 0, x: -12 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.05 }}
                className="flex items-center gap-3 rounded-2xl border border-line bg-white/[0.02] p-3.5"
              >
                <span className="tabular grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-white/[0.05] text-sm font-semibold text-fg-dim">
                  {i + 1}
                </span>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2">
                    <span className="truncate font-medium">{ex.name}</span>
                    {ex.pr && (
                      <span className="flex items-center gap-1 rounded-full bg-warn/15 px-2 py-0.5 text-[10px] font-medium text-warn">
                        <Trophy className="h-3 w-3" /> PR {ex.pr}kg
                      </span>
                    )}
                  </div>
                  <div className="text-xs text-fg-faint">{ex.muscle}</div>
                </div>
                <div className="flex items-center gap-3 text-xs">
                  <Spec label="sets">{ex.sets}</Spec>
                  <Spec label="reps">{ex.reps}</Spec>
                  <Spec label="kg">{ex.weightKg || "BW"}</Spec>
                  <span className="hidden items-center gap-1 text-fg-faint sm:flex">
                    <Timer className="h-3.5 w-3.5" />{ex.restSec}s
                  </span>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>

        <Link
          href="/app/scan"
          className="mt-4 flex items-center justify-center gap-2 rounded-2xl bg-gradient-to-b from-crimson-soft to-crimson py-3.5 font-semibold text-white shadow-[0_12px_30px_-12px_rgba(225,29,51,0.8)]"
        >
          <Play className="h-4 w-4" fill="currentColor" /> Start {plan.name}
        </Link>
      </Card>

      {/* history */}
      <section>
        <SectionHeader title="Recent Sessions" />
        <div className="space-y-2">
          {WORKOUT_HISTORY.map((s) => (
            <div key={s.id} className="glass flex items-center gap-3 rounded-2xl p-3.5">
              <span className="grid h-10 w-10 place-items-center rounded-xl bg-crimson/12 text-crimson-soft">
                <Repeat className="h-5 w-5" />
              </span>
              <div className="flex-1">
                <div className="font-medium">{s.planName}</div>
                <div className="text-xs text-fg-dim">{GYMS[s.gymId].shortName} · {s.date}</div>
              </div>
              <div className="text-right text-sm">
                <div className="tabular font-semibold">{formatDuration(s.durationSec)}</div>
                <div className="tabular text-xs text-fg-faint">{(s.volumeKg / 1000).toFixed(1)}k kg</div>
              </div>
              <ChevronRight className="h-4 w-4 text-fg-faint" />
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

function SummaryTile({ icon, label, value, color }: { icon: React.ReactNode; label: string; value: React.ReactNode; color: string }) {
  return (
    <div className="glass edge-light rounded-[22px] p-4">
      <span className="grid h-9 w-9 place-items-center rounded-xl" style={{ background: `${color}1a`, color }}>{icon}</span>
      <div className="mt-3 text-lg font-semibold">{value}</div>
      <div className="text-xs text-fg-faint">{label}</div>
    </div>
  );
}

function Spec({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="text-center">
      <div className="tabular font-semibold">{children}</div>
      <div className="text-[9px] uppercase tracking-widest text-fg-faint">{label}</div>
    </div>
  );
}
