"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Dumbbell, Clock, Layers, ChevronRight, Play } from "lucide-react";
import { Card } from "@/components/ui/Card";
import { WORKOUT_PLANS } from "@/lib/mock/data";

export function TodayWorkout() {
  const plan = WORKOUT_PLANS[0]; // Push Day
  const sets = plan.exercises.reduce((n, e) => n + e.sets, 0);
  return (
    <Card className="p-5" interactive>
      <div
        className="pointer-events-none absolute -right-12 -top-12 h-40 w-40 rounded-full opacity-30 blur-3xl"
        style={{ background: `radial-gradient(circle, ${plan.accent}, transparent 70%)` }}
      />
      <div className="relative">
        <div className="flex items-center justify-between">
          <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-fg-faint">
            Today&apos;s Workout
          </span>
          <span
            className="rounded-full px-2.5 py-1 text-xs font-medium"
            style={{ background: `${plan.accent}1a`, color: plan.accent }}
          >
            Scheduled
          </span>
        </div>

        <div className="mt-3 flex items-center gap-3">
          <span
            className="grid h-12 w-12 place-items-center rounded-2xl"
            style={{ background: `${plan.accent}1f`, color: plan.accent }}
          >
            <Dumbbell className="h-6 w-6" />
          </span>
          <div>
            <h3 className="text-xl font-semibold">{plan.name}</h3>
            <p className="text-xs text-fg-dim">{plan.focus}</p>
          </div>
        </div>

        <div className="mt-4 flex gap-2">
          <Chip icon={<Clock className="h-3.5 w-3.5" />}>~{plan.estMinutes} min</Chip>
          <Chip icon={<Layers className="h-3.5 w-3.5" />}>{plan.exercises.length} exercises</Chip>
          <Chip icon={<Dumbbell className="h-3.5 w-3.5" />}>{sets} sets</Chip>
        </div>

        <div className="mt-4 flex gap-2">
          <Link
            href="/app/scan"
            className="flex flex-1 items-center justify-center gap-2 rounded-2xl bg-gradient-to-b from-crimson-soft to-crimson py-3 text-sm font-semibold text-white shadow-[0_10px_24px_-10px_rgba(225,29,51,0.8)]"
          >
            <Play className="h-4 w-4" fill="currentColor" /> Start Session
          </Link>
          <Link
            href="/app/workout"
            className="grid h-12 w-12 place-items-center rounded-2xl border border-line bg-white/[0.03] text-fg-dim transition-colors hover:text-fg"
          >
            <ChevronRight className="h-5 w-5" />
          </Link>
        </div>
      </div>
    </Card>
  );
}

function Chip({ icon, children }: { icon: React.ReactNode; children: React.ReactNode }) {
  return (
    <motion.span
      whileHover={{ y: -1 }}
      className="inline-flex items-center gap-1.5 rounded-full border border-line bg-white/[0.03] px-3 py-1.5 text-xs text-fg-dim"
    >
      {icon}
      {children}
    </motion.span>
  );
}
