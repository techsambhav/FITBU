"use client";

import { TrendingDown, Clock, Dumbbell, Beef, Flame, Activity } from "lucide-react";
import { Card } from "@/components/ui/Card";
import { SectionHeader } from "@/components/ui/Bits";
import { AnimatedNumber } from "@/components/ui/AnimatedNumber";
import { WorkoutChart } from "@/components/charts/WorkoutChart";
import { WeightChart } from "@/components/charts/WeightChart";
import { ProteinChart } from "@/components/charts/ProteinChart";
import { Heatmap } from "@/components/charts/Heatmap";
import { ReportCard } from "@/components/analytics/ReportCard";
import { USER } from "@/lib/mock/data";

export default function AnalyticsPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-semibold tracking-tight">Analytics</h1>
        <p className="mt-1.5 text-sm text-fg-dim">Your training, body and nutrition — visualized.</p>
      </div>

      <ReportCard />

      {/* KPI row */}
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        <Kpi icon={<Clock className="h-4 w-4" />} label="Avg. workout" value={<><AnimatedNumber value={59} /> min</>} delta="+4 min" up color="#e11d33" />
        <Kpi icon={<Dumbbell className="h-4 w-4" />} label="Weekly sessions" value={<AnimatedNumber value={5} />} delta="+1" up color="#ff6a3d" />
        <Kpi icon={<Beef className="h-4 w-4" />} label="Avg. protein" value={<><AnimatedNumber value={133} />g</>} delta="-6g" color="#f59e0b" />
        <Kpi icon={<TrendingDown className="h-4 w-4" />} label="Weight" value={<><AnimatedNumber value={USER.weightKg} decimals={1} /> kg</>} delta="-3.2 kg" up color="#34d399" />
      </div>

      <div className="grid gap-5 lg:grid-cols-2">
        <Card className="p-5">
          <SectionHeader title="Weekly Workout Minutes" />
          <WorkoutChart />
        </Card>
        <Card className="p-5">
          <SectionHeader title="Weight Progress" />
          <WeightChart />
        </Card>
      </div>

      <div className="grid gap-5 lg:grid-cols-[1.3fr_1fr]">
        <Card className="p-5">
          <SectionHeader title="Protein · Daily" />
          <ProteinChart />
        </Card>
        <Card className="p-5">
          <div className="mb-3 flex items-center justify-between px-1">
            <h2 className="text-[13px] font-medium uppercase tracking-[0.2em] text-fg-faint">Workout Heatmap</h2>
            <span className="flex items-center gap-1.5 text-xs text-fg-dim">
              <Flame className="h-3.5 w-3.5 text-ember" /> 44 sessions
            </span>
          </div>
          <Heatmap />
        </Card>
      </div>

      <Card className="p-5">
        <div className="flex items-center gap-3">
          <span className="grid h-11 w-11 place-items-center rounded-2xl bg-crimson/15 text-crimson-soft">
            <Activity className="h-5 w-5" />
          </span>
          <div>
            <h2 className="font-semibold">Consistency insight</h2>
            <p className="text-sm text-fg-dim">
              You train hardest on <span className="text-fg">Thursdays</span> and skip most <span className="text-fg">Wednesdays</span>.
              Move one session to mid-week to smooth your load and protect recovery.
            </p>
          </div>
        </div>
      </Card>
    </div>
  );
}

function Kpi({ icon, label, value, delta, up, color }: { icon: React.ReactNode; label: string; value: React.ReactNode; delta: string; up?: boolean; color: string }) {
  return (
    <div className="glass edge-light rounded-[22px] p-4">
      <div className="flex items-center justify-between">
        <span className="grid h-9 w-9 place-items-center rounded-xl" style={{ background: `${color}1a`, color }}>{icon}</span>
        <span className={`text-xs font-medium ${up ? "text-good" : "text-fg-dim"}`}>{delta}</span>
      </div>
      <div className="mt-3 text-xl font-semibold">{value}</div>
      <div className="text-xs text-fg-faint">{label}</div>
    </div>
  );
}
