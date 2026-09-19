"use client";

import Link from "next/link";
import { Clock, Users, TrendingUp, Sparkles, Lock, QrCode, Gauge } from "lucide-react";
import { Card } from "@/components/ui/Card";
import { ProgressRing } from "@/components/ui/ProgressRing";
import { Pill, MiniStat } from "@/components/ui/Bits";
import { AnimatedNumber } from "@/components/ui/AnimatedNumber";
import { CrowdChart } from "./CrowdChart";
import { GYMS, levelColor } from "@/lib/mock/gyms";
import { useForecast, useLiveOccupancy, useD6Status } from "@/lib/live";
import { formatTime } from "@/lib/utils";
import type { GymId } from "@/lib/types";

export function GymDetail({ gymId }: { gymId: GymId }) {
  const gym = GYMS[gymId];
  const occ = useLiveOccupancy(gymId);
  const fc = useForecast(gymId);
  const d6 = useD6Status();
  const color = levelColor(occ.level);
  const isD6 = gymId === "d6-hostel";

  return (
    <Card inView className="p-0">
      <div
        className="pointer-events-none absolute -right-24 -top-24 h-64 w-64 rounded-full opacity-30 blur-3xl"
        style={{ background: `radial-gradient(circle, ${color}, transparent 70%)` }}
      />
      <div className="relative p-6">
        {/* header */}
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <h2 className="text-xl font-semibold">{gym.name}</h2>
            <p className="mt-1 text-sm text-fg-dim">{gym.location} · Capacity {gym.capacity}</p>
          </div>
          <Pill color={color}>{occ.level}</Pill>
        </div>

        {/* ring + live stats */}
        <div className="mt-6 grid gap-6 sm:grid-cols-[auto_1fr] sm:items-center">
          <div className="mx-auto sm:mx-0">
            <ProgressRing percent={occ.percent} size={188} stroke={14} color={color}>
              <div className="text-center">
                <div className="tabular text-5xl font-bold leading-none">
                  <AnimatedNumber value={occ.percent} />
                  <span className="text-2xl text-fg-dim">%</span>
                </div>
                <div className="mt-1.5 text-[11px] uppercase tracking-widest text-fg-faint">Filled now</div>
              </div>
            </ProgressRing>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <IconStat icon={Users} label="Inside now" value={<><AnimatedNumber value={occ.current} /> / {gym.capacity}</>} />
            <IconStat icon={Clock} label="Est. wait" value={occ.waitMinutes === 0 ? "No wait" : `~${occ.waitMinutes} min`} />
            <IconStat icon={TrendingUp} label="Best time" value={fc.bestTimeLabel} accent={color} />
            <IconStat icon={Gauge} label="Confidence" value={`${fc.confidence}%`} />
          </div>
        </div>

        {/* D6 rule */}
        {isD6 && (
          <div className="mt-5 flex items-center gap-2.5 rounded-2xl border border-line bg-white/[0.03] px-4 py-3 text-sm">
            <Lock className="h-4 w-4 shrink-0 text-crimson-soft" />
            {d6.girlsOnly ? (
              <span><span className="font-semibold">Girls only</span> until {formatTime(d6.cutoffHour)} · open for everyone after 1 PM.</span>
            ) : (
              <span><span className="font-semibold text-good">Open for everyone</span> · girls-only applies before 1 PM.</span>
            )}
          </div>
        )}

        {/* prediction row */}
        <div className="mt-5 grid grid-cols-3 gap-3">
          <Forecast label="Now" percent={fc.now.percent} level={fc.now.level} />
          <Forecast label="In 30 min" percent={fc.in30.percent} level={fc.in30.level} />
          <Forecast label="In 1 hour" percent={fc.in60.percent} level={fc.in60.level} />
        </div>

        {/* chart */}
        <div className="mt-6">
          <div className="mb-2 flex items-center justify-between px-1">
            <span className="text-xs font-medium uppercase tracking-widest text-fg-faint">Today&apos;s crowd forecast</span>
            <span className="flex items-center gap-1.5 text-xs text-fg-dim">
              <Sparkles className="h-3.5 w-3.5 text-crimson-soft" /> Peak {fc.peakLabel}
            </span>
          </div>
          <CrowdChart gymId={gymId} color={color} />
        </div>

        <div className="mt-5 grid grid-cols-2 gap-3 rounded-2xl border border-line bg-white/[0.02] p-4">
          <MiniStat label="Recommended arrival" accent={color}>{fc.bestTimeLabel}</MiniStat>
          <MiniStat label="Expected peak">{fc.peakLabel}</MiniStat>
        </div>

        <Link
          href="/app/scan"
          className="mt-5 flex items-center justify-center gap-2 rounded-2xl bg-gradient-to-b from-crimson-soft to-crimson py-3.5 font-semibold text-white shadow-[0_12px_30px_-12px_rgba(225,29,51,0.8)] transition-transform hover:scale-[1.01]"
        >
          <QrCode className="h-5 w-5" /> Check in to {gym.shortName}
        </Link>
      </div>
    </Card>
  );
}

function IconStat({
  icon: Icon,
  label,
  value,
  accent,
}: {
  icon: typeof Users;
  label: string;
  value: React.ReactNode;
  accent?: string;
}) {
  return (
    <div className="flex items-center gap-3 rounded-2xl border border-line bg-white/[0.02] px-3.5 py-3">
      <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-white/[0.05] text-fg-dim">
        <Icon className="h-4 w-4" />
      </span>
      <div className="min-w-0">
        <div className="text-[10px] uppercase tracking-widest text-fg-faint">{label}</div>
        <div className="text-sm font-semibold" style={accent ? { color: accent } : undefined}>{value}</div>
      </div>
    </div>
  );
}

function Forecast({ label, percent, level }: { label: string; percent: number; level: string }) {
  const color = levelColor(level as never);
  return (
    <div className="rounded-2xl border border-line bg-white/[0.03] px-3 py-3 text-center">
      <div className="text-[10px] uppercase tracking-widest text-fg-faint">{label}</div>
      <div className="tabular mt-1 text-2xl font-bold" style={{ color }}>{percent}%</div>
      <div className="mt-0.5 text-[11px]" style={{ color }}>{level}</div>
    </div>
  );
}
