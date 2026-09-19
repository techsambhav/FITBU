"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Clock, MapPin, Sparkles, TrendingUp, Users, ChevronRight, Lock } from "lucide-react";
import { Card } from "@/components/ui/Card";
import { TiltCard } from "@/components/fx/TiltCard";
import { ProgressRing } from "@/components/ui/ProgressRing";
import { Pill } from "@/components/ui/Bits";
import { AnimatedNumber } from "@/components/ui/AnimatedNumber";
import { GYMS, levelColor } from "@/lib/mock/gyms";
import { useForecast, useLiveOccupancy, useD6Status } from "@/lib/live";
import { formatTime } from "@/lib/utils";
import type { GymId } from "@/lib/types";

export function GymCard({ gymId, index = 0 }: { gymId: GymId; index?: number }) {
  const gym = GYMS[gymId];
  const occ = useLiveOccupancy(gymId);
  const fc = useForecast(gymId);
  const d6 = useD6Status();
  const color = levelColor(occ.level);
  const isD6 = gymId === "d6-hostel";

  return (
    <TiltCard max={6} className="h-full">
    <Card
      inView
      className="p-0"
      transition={{ type: "spring", stiffness: 120, damping: 18, delay: index * 0.08 }}
    >
      {/* ambient accent */}
      <div
        className="pointer-events-none absolute -right-16 -top-16 h-52 w-52 rounded-full opacity-40 blur-3xl"
        style={{ background: `radial-gradient(circle, ${color}55, transparent 70%)` }}
      />

      <div className="relative p-5">
        <div className="flex items-start justify-between">
          <div>
            <h3 className="text-lg font-semibold leading-tight">{gym.name}</h3>
            <p className="mt-1 flex items-center gap-1.5 text-xs text-fg-dim">
              <MapPin className="h-3.5 w-3.5" /> {gym.location}
            </p>
          </div>
          <Pill color={color}>{occ.level}</Pill>
        </div>

        <div className="mt-5 flex items-center gap-5">
          <ProgressRing percent={occ.percent} size={132} stroke={11} color={color}>
            <div className="text-center">
              <div className="tabular text-3xl font-semibold leading-none">
                <AnimatedNumber value={occ.percent} />
                <span className="text-base text-fg-dim">%</span>
              </div>
              <div className="mt-1 text-[10px] uppercase tracking-widest text-fg-faint">filled</div>
            </div>
          </ProgressRing>

          <div className="flex-1 space-y-3">
            <Stat icon={Users} label="Inside now">
              <AnimatedNumber value={occ.current} /> / {gym.capacity}
            </Stat>
            <Stat icon={Clock} label="Est. wait">
              {occ.waitMinutes === 0 ? "No wait" : `~${occ.waitMinutes} min`}
            </Stat>
            <Stat icon={TrendingUp} label="Best time today" accent={color}>
              {fc.bestTimeLabel}
            </Stat>
          </div>
        </div>

        {/* D6 special rule */}
        {isD6 && (
          <div className="mt-4 flex items-center gap-2 rounded-2xl border border-line bg-white/[0.03] px-3.5 py-2.5 text-xs">
            <Lock className="h-3.5 w-3.5 text-crimson-soft" />
            {d6.girlsOnly ? (
              <span>
                <span className="font-semibold text-fg">Girls only</span>{" "}
                <span className="text-fg-dim">until {formatTime(d6.cutoffHour)} · opens for everyone after</span>
              </span>
            ) : (
              <span className="text-fg-dim">
                <span className="font-semibold text-good">Open for everyone</span> · girls-only resets tomorrow before {formatTime(d6.cutoffHour)}
              </span>
            )}
          </div>
        )}

        {/* Prediction strip */}
        <div className="mt-4 grid grid-cols-3 gap-2">
          <Forecast label="Now" percent={fc.now.percent} />
          <Forecast label="30 min" percent={fc.in30.percent} />
          <Forecast label="1 hour" percent={fc.in60.percent} />
        </div>

        <div className="mt-3 flex items-center justify-between rounded-2xl bg-gradient-to-r from-crimson/10 to-transparent px-3.5 py-2.5">
          <p className="flex items-center gap-2 text-xs text-fg-dim">
            <Sparkles className="h-3.5 w-3.5 text-crimson-soft" />
            Heavy crowd expected <span className="font-medium text-fg">{fc.peakLabel}</span>
          </p>
          <span className="tabular text-[11px] text-fg-faint">{fc.confidence}% conf.</span>
        </div>

        <Link
          href="/app/gyms"
          className="mt-4 flex items-center justify-center gap-1.5 rounded-2xl border border-line bg-white/[0.03] py-2.5 text-sm font-medium text-fg-dim transition-colors hover:bg-white/[0.06] hover:text-fg"
        >
          View live details <ChevronRight className="h-4 w-4" />
        </Link>
      </div>
    </Card>
    </TiltCard>
  );
}

function Stat({
  icon: Icon,
  label,
  children,
  accent,
}: {
  icon: typeof Users;
  label: string;
  children: React.ReactNode;
  accent?: string;
}) {
  return (
    <div className="flex items-center gap-3">
      <span className="grid h-8 w-8 shrink-0 place-items-center rounded-xl bg-white/[0.05] text-fg-dim">
        <Icon className="h-4 w-4" />
      </span>
      <div className="min-w-0">
        <div className="text-[10px] uppercase tracking-widest text-fg-faint">{label}</div>
        <div className="text-sm font-semibold" style={accent ? { color: accent } : undefined}>
          {children}
        </div>
      </div>
    </div>
  );
}

function Forecast({ label, percent }: { label: string; percent: number }) {
  const color = levelColor(
    percent < 12 ? "Very Low" : percent < 28 ? "Low" : percent < 45 ? "Comfortable" : percent < 65 ? "Moderate" : percent < 82 ? "Busy" : "Very Busy",
  );
  return (
    <motion.div
      whileHover={{ y: -2 }}
      className="rounded-2xl border border-line bg-white/[0.03] px-3 py-2.5 text-center"
    >
      <div className="text-[10px] uppercase tracking-widest text-fg-faint">{label}</div>
      <div className="tabular mt-1 text-lg font-semibold" style={{ color }}>
        {percent}%
      </div>
    </motion.div>
  );
}
