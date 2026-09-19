"use client";

import { motion } from "framer-motion";
import { Flame, Trophy, TrendingUp } from "lucide-react";
import { Card } from "@/components/ui/Card";
import { ProgressRing } from "@/components/ui/ProgressRing";
import { AnimatedNumber } from "@/components/ui/AnimatedNumber";
import { Embers } from "@/components/fx/Embers";
import { USER, TODAY } from "@/lib/mock/data";

function scoreLabel(s: number) {
  if (s >= 85) return { text: "Elite form", color: "#34d399" };
  if (s >= 70) return { text: "Dialed in", color: "#86efac" };
  if (s >= 50) return { text: "On track", color: "#f59e0b" };
  return { text: "Let's move", color: "#fb7185" };
}

export function HeroScore() {
  const label = scoreLabel(TODAY.fitnessScore);
  return (
    <Card glow className="scanlines overflow-hidden p-6">
      <div className="pointer-events-none absolute inset-0 opacity-70">
        <Embers density={26} />
      </div>
      <div className="bg-grid pointer-events-none absolute inset-0 opacity-60" />
      <div className="pointer-events-none absolute -left-10 -top-10 h-40 w-40 rounded-full bg-crimson/20 blur-3xl" />
      <div className="relative flex flex-col items-center gap-6 sm:flex-row sm:items-center sm:gap-8">
        <ProgressRing percent={TODAY.fitnessScore} size={188} stroke={14} color="#e11d33">
          <div className="text-center">
            <div className="text-[11px] uppercase tracking-[0.25em] text-fg-faint">Fitness Score</div>
            <div className="tabular mt-1 text-7xl font-bold leading-none text-gradient blood-glow">
              <AnimatedNumber value={TODAY.fitnessScore} duration={1.6} />
            </div>
            <div className="mt-1.5 text-sm font-medium" style={{ color: label.color }}>
              {label.text}
            </div>
          </div>
        </ProgressRing>

        <div className="flex-1 space-y-3">
          <MetricRow
            icon={<Flame className="h-5 w-5 text-ember" />}
            label="Current streak"
            value={<><AnimatedNumber value={USER.streak} /> days</>}
            hint="Personal best: 21"
          />
          <MetricRow
            icon={<Trophy className="h-5 w-5 text-warn" />}
            label="Total gym visits"
            value={<AnimatedNumber value={USER.totalVisits} />}
            hint="Top 4% on campus"
          />
          <MetricRow
            icon={<TrendingUp className="h-5 w-5 text-good" />}
            label="Weekly trend"
            value="+6 pts"
            hint="vs. last week"
          />
        </div>
      </div>
    </Card>
  );
}

function MetricRow({
  icon,
  label,
  value,
  hint,
}: {
  icon: React.ReactNode;
  label: string;
  value: React.ReactNode;
  hint: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, x: 16 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ type: "spring", stiffness: 140, damping: 18 }}
      className="flex items-center gap-3.5 rounded-2xl border border-line bg-white/[0.02] px-4 py-3"
    >
      <span className="grid h-10 w-10 place-items-center rounded-xl bg-white/[0.05]">{icon}</span>
      <div className="flex-1">
        <div className="text-[11px] uppercase tracking-widest text-fg-faint">{label}</div>
        <div className="text-lg font-semibold">{value}</div>
      </div>
      <div className="text-right text-[11px] text-fg-faint">{hint}</div>
    </motion.div>
  );
}
