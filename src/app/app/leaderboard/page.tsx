"use client";

import { motion } from "framer-motion";
import { Crown, Medal, Flame, TrendingUp, TrendingDown, Trophy, Gift, Clock, Dumbbell, Sparkles } from "lucide-react";
import { Card } from "@/components/ui/Card";
import { SectionHeader, Pill } from "@/components/ui/Bits";
import { AnimatedNumber } from "@/components/ui/AnimatedNumber";
import { GlitchText } from "@/components/fx/GlitchText";
import { LEADERBOARD, REWARDS, YOU, TOTAL_STUDENTS, POINTS } from "@/lib/mock/leaderboard";
import type { LeaderboardEntry } from "@/lib/types";
import { cn } from "@/lib/utils";

const rankColor = (r: number) => (r === 1 ? "#ffcc33" : r === 2 ? "#d9d9e0" : r === 3 ? "#ff8a4c" : "#e11d33");

export default function LeaderboardPage() {
  const podium = LEADERBOARD.slice(0, 3);
  const rest = LEADERBOARD.slice(3);
  const percentile = Math.max(1, Math.round((YOU.rank / TOTAL_STUDENTS) * 100));

  return (
    <div className="space-y-7">
      <div>
        <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.25em] text-fg-faint">
          <Trophy className="h-3.5 w-3.5 text-crimson-soft" /> October · Live Rankings
        </p>
        <h1 className="mt-2 text-4xl uppercase leading-none sm:text-5xl">
          Beast <GlitchText text="Board" className="text-crimson-gradient blood-glow" />
        </h1>
        <p className="mt-2 text-sm text-fg-dim">
          Points = showing up + streak + logged workouts. Top of the board wins real rewards every month.
        </p>
      </div>

      {/* Your standing */}
      <Card glow className="relative overflow-hidden p-6">
        <div className="pointer-events-none absolute -right-10 -top-10 h-40 w-40 rounded-full bg-crimson/20 blur-3xl" />
        <div className="relative flex flex-wrap items-center gap-6">
          <div className="flex items-center gap-4">
            <div className="grid h-16 w-16 place-items-center rounded-2xl bg-gradient-to-br from-crimson-soft to-crimson-deep text-xl font-bold text-white">
              {YOU.initials}
            </div>
            <div>
              <div className="text-xs uppercase tracking-widest text-fg-faint">Your rank</div>
              <div className="flex items-end gap-1">
                <span className="text-5xl font-bold leading-none text-gradient">#<AnimatedNumber value={YOU.rank} /></span>
              </div>
              <div className="mt-1 text-xs text-good">Top {percentile}% on campus</div>
            </div>
          </div>
          <div className="ml-auto grid grid-cols-3 gap-3 text-center">
            <Stat label="Points" value={<AnimatedNumber value={YOU.points} />} accent="#e11d33" />
            <Stat label="Streak" value={<><AnimatedNumber value={YOU.streak} />🔥</>} accent="#ff6a3d" />
            <Stat label="Gym hrs" value={<AnimatedNumber value={YOU.hours} />} accent="#34d399" />
          </div>
        </div>
        <div className="relative mt-5 rounded-2xl border border-line bg-white/[0.02] px-4 py-3 text-sm text-fg-dim">
          <Sparkles className="mr-1.5 inline h-4 w-4 text-crimson-soft" />
          <span className="font-semibold text-fg">115 points</span> behind #4. One more session with a logged workout and you&apos;re on the podium chase.
        </div>
      </Card>

      {/* Podium */}
      <section>
        <SectionHeader title="Reward Zone · Top 3" />
        <div className="grid grid-cols-3 gap-3">
          {[podium[1], podium[0], podium[2]].map((e, i) => {
            const center = i === 1;
            return (
              <motion.div
                key={e.id}
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1, type: "spring", stiffness: 140, damping: 16 }}
                className={cn(
                  "glass edge-light relative flex flex-col items-center rounded-[24px] p-4 text-center",
                  center ? "mt-0 border-[color:rgba(255,204,51,0.35)]" : "mt-6",
                )}
                style={center ? { boxShadow: "0 0 0 1px rgba(255,204,51,0.25), 0 20px 50px -24px rgba(255,204,51,0.6)" } : undefined}
              >
                <span
                  className="grid h-7 w-7 place-items-center rounded-full text-xs font-bold"
                  style={{ background: `${rankColor(e.rank)}22`, color: rankColor(e.rank) }}
                >
                  {e.rank}
                </span>
                <div
                  className="mt-3 grid place-items-center rounded-2xl font-bold text-white"
                  style={{
                    width: center ? 64 : 52, height: center ? 64 : 52,
                    background: `linear-gradient(140deg, ${rankColor(e.rank)}, #8f0f20)`,
                  }}
                >
                  {e.initials}
                </div>
                {e.rank === 1 ? (
                  <Crown className="mt-2 h-5 w-5" style={{ color: rankColor(1) }} />
                ) : (
                  <Medal className="mt-2 h-4 w-4" style={{ color: rankColor(e.rank) }} />
                )}
                <div className="mt-1 truncate text-sm font-semibold">{e.name.split(" ")[0]}</div>
                <div className="text-[10px] text-fg-faint">{e.department} · {e.hostel}</div>
                <div className="tabular mt-2 text-lg font-bold" style={{ color: rankColor(e.rank) }}>
                  {e.points.toLocaleString("en-IN")}
                </div>
                <div className="flex items-center gap-1 text-[10px] text-fg-dim"><Flame className="h-3 w-3 text-ember" />{e.streak}d</div>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* Full ranking */}
      <section>
        <SectionHeader title={`Full Ranking · ${TOTAL_STUDENTS.toLocaleString("en-IN")} students`} />
        <Card className="divide-y divide-line p-0">
          {rest.map((e, i) => (
            <Row key={e.id} e={e} delay={i * 0.04} />
          ))}
        </Card>
      </section>

      {/* Rewards */}
      <section>
        <SectionHeader title="Monthly Rewards" action={<span className="text-xs text-fg-faint">Resets in 29 days</span>} />
        <div className="grid gap-3 sm:grid-cols-2">
          {REWARDS.map((r, i) => (
            <motion.div
              key={r.rankRange}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.06 }}
              className="glass edge-light flex items-center gap-4 rounded-[22px] p-4"
            >
              <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-crimson/12 text-2xl">{r.icon}</span>
              <div className="min-w-0">
                <div className="flex items-center gap-2">
                  <Pill color="#e11d33" dot={false}>{r.rankRange}</Pill>
                  <span className="font-semibold">{r.title}</span>
                </div>
                <p className="mt-1 text-sm text-fg-dim">{r.detail}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* How points work */}
      <Card className="p-5">
        <div className="mb-3 flex items-center gap-2">
          <Gift className="h-5 w-5 text-crimson-soft" />
          <h2 className="font-semibold">How points work</h2>
        </div>
        <div className="grid gap-3 sm:grid-cols-3">
          <HowTile icon={<Trophy className="h-4 w-4" />} value={`+${POINTS.checkIn}`} label="Check in (per day)" />
          <HowTile icon={<Flame className="h-4 w-4" />} value={`+${POINTS.perStreakDay}×streak`} label="Streak bonus / day" />
          <HowTile icon={<Dumbbell className="h-4 w-4" />} value={`+${POINTS.perExercise}/exercise`} label={`Logged workout (max +${POINTS.exerciseCap})`} />
        </div>
        <p className="mt-3 text-xs text-fg-faint">
          No gym timer, no scanning out — just show up, keep the streak alive, and log what you lift. Min 20 min counts as a session.
        </p>
      </Card>
    </div>
  );
}

function Row({ e, delay }: { e: LeaderboardEntry; delay: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -12 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ delay }}
      className={cn(
        "flex items-center gap-3 px-4 py-3.5 transition-colors",
        e.you ? "bg-crimson/[0.08]" : "hover:bg-white/[0.03]",
      )}
    >
      <span className="tabular w-7 text-center text-sm font-bold text-fg-dim">{e.rank}</span>
      <span
        className="grid h-10 w-10 shrink-0 place-items-center rounded-xl text-xs font-bold text-white"
        style={{ background: e.you ? "linear-gradient(140deg,#ff4d5e,#8f0f20)" : "rgba(255,255,255,0.06)" }}
      >
        {e.initials}
      </span>
      <div className="min-w-0 flex-1">
        <div className="flex items-center gap-2">
          <span className="truncate text-sm font-semibold">{e.name}</span>
          {e.you && <span className="rounded-full bg-crimson px-2 py-0.5 text-[9px] font-bold uppercase tracking-wider text-white">You</span>}
        </div>
        <div className="flex items-center gap-2 text-[11px] text-fg-faint">
          {e.department} · {e.hostel}
          <span className="flex items-center gap-0.5 text-ember"><Flame className="h-3 w-3" />{e.streak}d</span>
        </div>
      </div>
      <div className="flex items-center gap-3">
        <span className={cn("flex items-center", e.up ? "text-good" : "text-fg-faint")}>
          {e.up ? <TrendingUp className="h-4 w-4" /> : <TrendingDown className="h-4 w-4" />}
        </span>
        <span className="tabular w-16 text-right text-sm font-bold">{e.points.toLocaleString("en-IN")}</span>
      </div>
    </motion.div>
  );
}

function Stat({ label, value, accent }: { label: string; value: React.ReactNode; accent: string }) {
  return (
    <div className="rounded-2xl border border-line bg-white/[0.02] px-3 py-2.5">
      <div className="tabular text-xl font-bold" style={{ color: accent }}>{value}</div>
      <div className="text-[10px] uppercase tracking-widest text-fg-faint">{label}</div>
    </div>
  );
}

function HowTile({ icon, value, label }: { icon: React.ReactNode; value: string; label: string }) {
  return (
    <div className="flex items-center gap-3 rounded-2xl border border-line bg-white/[0.02] p-3.5">
      <span className="grid h-9 w-9 place-items-center rounded-xl bg-crimson/12 text-crimson-soft">{icon}</span>
      <div>
        <div className="text-sm font-bold">{value}</div>
        <div className="text-[11px] text-fg-faint">{label}</div>
      </div>
    </div>
  );
}
