"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  Flame, Trophy, Dumbbell, Target, Ruler, Weight, Activity,
  LogOut, ChevronRight, Settings, Award, Zap, Mail,
} from "lucide-react";
import { Card } from "@/components/ui/Card";
import { ProgressRing } from "@/components/ui/ProgressRing";
import { SectionHeader } from "@/components/ui/Bits";
import { AnimatedNumber } from "@/components/ui/AnimatedNumber";
import { USER, bmi, bmiLabel } from "@/lib/mock/data";

const GOALS = ["Muscle Gain", "Fat Loss", "Strength", "Maintenance"] as const;

const ACHIEVEMENTS = [
  { icon: Flame, label: "12-day streak", color: "#ff6a3d" },
  { icon: Trophy, label: "Squat 120kg PR", color: "#f59e0b" },
  { icon: Dumbbell, label: "150 sessions", color: "#e11d33" },
  { icon: Award, label: "Early bird ×20", color: "#34d399" },
];

export default function ProfilePage() {
  const bmiVal = bmi(USER.weightKg, USER.heightCm);
  const bmiPct = Math.min(100, Math.round((bmiVal / 40) * 100));
  const toTarget = USER.weightKg - USER.targetWeightKg;

  return (
    <div className="space-y-6">
      {/* header card */}
      <Card className="p-6">
        <div className="flex flex-col items-center gap-4 text-center sm:flex-row sm:text-left">
          <div className="relative">
            <div className="grid h-24 w-24 place-items-center rounded-[28px] bg-gradient-to-br from-crimson-soft to-crimson-deep text-3xl font-bold text-white shadow-[0_16px_40px_-12px_rgba(225,29,51,0.7)]">
              {USER.avatarInitials}
            </div>
            <span className="absolute -bottom-1 -right-1 grid h-8 w-8 place-items-center rounded-full border-2 border-ink bg-ember text-white">
              <Zap className="h-4 w-4" fill="currentColor" />
            </span>
          </div>
          <div className="flex-1">
            <h1 className="text-2xl font-semibold">{USER.name}</h1>
            <p className="mt-1 flex items-center justify-center gap-1.5 text-sm text-fg-dim sm:justify-start">
              <Mail className="h-3.5 w-3.5" /> {USER.email}
            </p>
            <div className="mt-3 flex flex-wrap justify-center gap-2 sm:justify-start">
              <Tag>{USER.department}</Tag>
              <Tag>{USER.year}</Tag>
              <Tag accent>{USER.goal}</Tag>
            </div>
          </div>
          <Link href="/app" className="grid h-10 w-10 place-items-center rounded-2xl border border-line bg-white/[0.03] text-fg-dim transition-colors hover:text-fg">
            <Settings className="h-5 w-5" />
          </Link>
        </div>

        <div className="mt-6 grid grid-cols-3 gap-3">
          <HeaderStat icon={<Flame className="h-4 w-4 text-ember" />} value={<AnimatedNumber value={USER.streak} />} label="Day streak" />
          <HeaderStat icon={<Dumbbell className="h-4 w-4 text-crimson-soft" />} value={<AnimatedNumber value={USER.totalVisits} />} label="Gym visits" />
          <HeaderStat icon={<Trophy className="h-4 w-4 text-warn" />} value={<AnimatedNumber value={3} />} label="PRs / month" />
        </div>
      </Card>

      <div className="grid gap-5 lg:grid-cols-[1fr_1.1fr]">
        {/* body metrics */}
        <Card className="p-5">
          <SectionHeader title="Body Metrics" />
          <div className="flex items-center gap-5">
            <ProgressRing percent={bmiPct} size={132} stroke={11} color="#34d399">
              <div className="text-center">
                <div className="tabular text-3xl font-bold">{bmiVal}</div>
                <div className="text-[10px] uppercase tracking-widest text-fg-faint">BMI</div>
                <div className="mt-0.5 text-xs text-good">{bmiLabel(bmiVal)}</div>
              </div>
            </ProgressRing>
            <div className="flex-1 space-y-2.5">
              <Metric icon={<Ruler className="h-4 w-4" />} label="Height" value={`${USER.heightCm} cm`} />
              <Metric icon={<Weight className="h-4 w-4" />} label="Weight" value={`${USER.weightKg} kg`} />
              <Metric icon={<Target className="h-4 w-4" />} label="Target" value={`${USER.targetWeightKg} kg`} accent />
            </div>
          </div>
          <div className="mt-4 rounded-2xl border border-line bg-white/[0.02] p-4 text-center">
            <span className="text-sm text-fg-dim">
              <span className="tabular font-semibold text-ember">{toTarget.toFixed(1)} kg</span> to your target weight
            </span>
          </div>
        </Card>

        {/* goal */}
        <Card className="p-5">
          <SectionHeader title="Primary Goal" />
          <div className="grid grid-cols-2 gap-2.5">
            {GOALS.map((g) => {
              const active = g === USER.goal;
              return (
                <div
                  key={g}
                  className={`flex items-center gap-2.5 rounded-2xl border p-3.5 ${
                    active ? "border-crimson/50 bg-crimson/[0.08]" : "border-line bg-white/[0.02]"
                  }`}
                >
                  <span className={`grid h-8 w-8 place-items-center rounded-xl ${active ? "bg-crimson/20 text-crimson-soft" : "bg-white/[0.05] text-fg-faint"}`}>
                    <Target className="h-4 w-4" />
                  </span>
                  <span className={`text-sm font-medium ${active ? "text-fg" : "text-fg-dim"}`}>{g}</span>
                </div>
              );
            })}
          </div>
          <div className="mt-4 flex items-center gap-3 rounded-2xl border border-line bg-white/[0.02] p-4">
            <Activity className="h-5 w-5 text-crimson-soft" />
            <p className="text-sm text-fg-dim">
              On a <span className="text-fg">fat-loss</span> block. Keep protein ≥150g and hit 4–5 sessions weekly.
            </p>
          </div>
        </Card>
      </div>

      {/* achievements */}
      <section>
        <SectionHeader title="Achievements" />
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          {ACHIEVEMENTS.map((a, i) => (
            <motion.div
              key={a.label}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.06 }}
              className="glass edge-light flex flex-col items-center gap-2 rounded-[22px] p-4 text-center"
            >
              <span className="grid h-12 w-12 place-items-center rounded-2xl" style={{ background: `${a.color}1a`, color: a.color }}>
                <a.icon className="h-6 w-6" />
              </span>
              <span className="text-xs font-medium text-fg-dim">{a.label}</span>
            </motion.div>
          ))}
        </div>
      </section>

      {/* menu */}
      <Card className="divide-y divide-line p-0">
        {[
          { label: "Admin panel", href: "/admin", icon: Settings },
          { label: "Notifications", href: "/app/notifications", icon: Flame },
        ].map((m) => (
          <Link key={m.label} href={m.href} className="flex items-center gap-3 px-5 py-4 transition-colors hover:bg-white/[0.03]">
            <m.icon className="h-5 w-5 text-fg-dim" />
            <span className="flex-1 text-sm font-medium">{m.label}</span>
            <ChevronRight className="h-4 w-4 text-fg-faint" />
          </Link>
        ))}
        <Link href="/" className="flex items-center gap-3 px-5 py-4 text-crimson-soft transition-colors hover:bg-crimson/[0.06]">
          <LogOut className="h-5 w-5" />
          <span className="flex-1 text-sm font-medium">Sign out</span>
        </Link>
      </Card>
    </div>
  );
}

function Tag({ children, accent }: { children: React.ReactNode; accent?: boolean }) {
  return (
    <span className={`rounded-full border px-3 py-1 text-xs font-medium ${accent ? "border-crimson/40 bg-crimson/10 text-crimson-soft" : "border-line bg-white/[0.03] text-fg-dim"}`}>
      {children}
    </span>
  );
}

function HeaderStat({ icon, value, label }: { icon: React.ReactNode; value: React.ReactNode; label: string }) {
  return (
    <div className="rounded-2xl border border-line bg-white/[0.02] p-3.5 text-center">
      <div className="mb-1 flex justify-center">{icon}</div>
      <div className="tabular text-xl font-bold">{value}</div>
      <div className="text-[10px] uppercase tracking-widest text-fg-faint">{label}</div>
    </div>
  );
}

function Metric({ icon, label, value, accent }: { icon: React.ReactNode; label: string; value: string; accent?: boolean }) {
  return (
    <div className="flex items-center gap-3">
      <span className="grid h-8 w-8 place-items-center rounded-xl bg-white/[0.05] text-fg-dim">{icon}</span>
      <span className="flex-1 text-sm text-fg-dim">{label}</span>
      <span className={`text-sm font-semibold ${accent ? "text-ember" : ""}`}>{value}</span>
    </div>
  );
}
