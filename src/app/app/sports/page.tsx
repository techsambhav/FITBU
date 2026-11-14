"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { MapPin, Users, Clock, CalendarCheck, Radio, Plus, Check, Trophy } from "lucide-react";
import { Card } from "@/components/ui/Card";
import { SectionHeader, Pill, Meter } from "@/components/ui/Bits";
import { AnimatedNumber } from "@/components/ui/AnimatedNumber";
import { GlitchText } from "@/components/fx/GlitchText";
import { TiltCard } from "@/components/fx/TiltCard";
import { SPORTS, FACILITIES, FIXTURES, PICKUP, facilityLevel } from "@/lib/mock/sports";

export default function SportsPage() {
  return (
    <div className="space-y-7">
      <div>
        <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.25em] text-fg-faint">
          <Trophy className="h-3.5 w-3.5 text-crimson-soft" /> Bennett University
        </p>
        <h1 className="mt-2 text-4xl uppercase leading-none sm:text-5xl">
          Campus <GlitchText text="Sports" className="text-crimson-gradient blood-glow" />
        </h1>
        <p className="mt-2 text-sm text-fg-dim">
          Live court availability, book a slot, catch scores, and find people to play with.
        </p>
      </div>

      {/* Live facilities */}
      <section>
        <SectionHeader title="Live Facility Availability" action={<span className="flex items-center gap-1.5 text-xs text-crimson-soft"><Radio className="h-3.5 w-3.5" /> Updating</span>} />
        <div className="grid gap-3 sm:grid-cols-2">
          {FACILITIES.map((f, i) => {
            const pct = Math.round((f.current / f.capacity) * 100);
            const lvl = facilityLevel(pct);
            return (
              <motion.div
                key={f.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: (i % 2) * 0.05 }}
                className="glass edge-light rounded-[22px] p-4"
              >
                <div className="flex items-start justify-between">
                  <div className="min-w-0">
                    <div className="font-semibold">{f.name}</div>
                    <div className="flex items-center gap-1 text-xs text-fg-dim"><MapPin className="h-3 w-3" />{f.location}</div>
                  </div>
                  <Pill color={lvl.color}>{lvl.label}</Pill>
                </div>
                <div className="mt-3 flex items-center justify-between text-xs text-fg-dim">
                  <span className="flex items-center gap-1"><Users className="h-3.5 w-3.5" /> {f.current}/{f.capacity}</span>
                  <span className="flex items-center gap-1"><Clock className="h-3.5 w-3.5" /> till {f.openUntil}</span>
                </div>
                <Meter className="mt-2" value={f.current} max={f.capacity} color={lvl.color} height={6} />
                <button
                  disabled={!f.bookable || pct >= 100}
                  className="mt-3 flex w-full items-center justify-center gap-1.5 rounded-xl border border-line bg-white/[0.03] py-2.5 text-sm font-medium text-fg-dim transition-colors enabled:hover:bg-crimson/15 enabled:hover:text-fg disabled:opacity-40"
                >
                  <CalendarCheck className="h-4 w-4" />
                  {pct >= 100 ? "Full" : f.bookable ? "Book a slot" : "Walk-in only"}
                </button>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* Scores */}
      <section>
        <SectionHeader title="Scores & Fixtures" />
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {FIXTURES.map((fx, i) => (
            <motion.div
              key={fx.id}
              initial={{ opacity: 0, scale: 0.97 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: (i % 3) * 0.05 }}
              className="glass edge-light rounded-[20px] p-4"
            >
              <div className="flex items-center justify-between text-[11px] text-fg-faint">
                <span>{fx.sport}</span>
                {fx.status === "live" ? (
                  <span className="flex items-center gap-1 font-semibold text-crimson-soft">
                    <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-crimson-soft" /> LIVE
                  </span>
                ) : fx.status === "final" ? (
                  <span className="text-fg-faint">FINAL</span>
                ) : (
                  <span className="text-warn">UPCOMING</span>
                )}
              </div>
              <div className="mt-3 space-y-2">
                <ScoreRow name={fx.home} score={fx.homeScore} />
                <ScoreRow name={fx.away} score={fx.awayScore} />
              </div>
              <div className="mt-3 flex items-center justify-between border-t border-line pt-2 text-[11px] text-fg-faint">
                <span>{fx.when}</span>
                <span>{fx.venue}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Pick-up games */}
      <section>
        <SectionHeader title="Pick-up Games Forming Now" action={<span className="text-xs text-fg-faint">Tap to join</span>} />
        <div className="space-y-2.5">
          {PICKUP.map((p) => (
            <JoinRow key={p.id} p={p} />
          ))}
        </div>
      </section>

      {/* Sports directory */}
      <section>
        <SectionHeader title="All Sports at Bennett" />
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
          {SPORTS.map((s, i) => (
            <motion.div
              key={s.id}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: (i % 5) * 0.04 }}
            >
              <TiltCard max={10} className="h-full">
                <div className="glass edge-light relative h-full overflow-hidden rounded-[20px] p-4 text-center">
                  <div
                    className="pointer-events-none absolute -right-6 -top-6 h-20 w-20 rounded-full opacity-30 blur-2xl"
                    style={{ background: s.accent }}
                  />
                  <div className="text-3xl">{s.icon}</div>
                  <div className="mt-2 text-sm font-semibold">{s.name}</div>
                  <div className="mt-0.5 text-[10px] uppercase tracking-widest text-fg-faint">{s.category}</div>
                  <div className="mt-2 flex items-center justify-center gap-1 text-xs" style={{ color: s.accent }}>
                    <Users className="h-3 w-3" /> <AnimatedNumber value={s.members} />
                  </div>
                </div>
              </TiltCard>
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  );
}

function ScoreRow({ name, score }: { name: string; score: number | null }) {
  return (
    <div className="flex items-center justify-between">
      <span className="truncate text-sm font-medium">{name}</span>
      <span className="tabular text-lg font-bold">{score ?? "–"}</span>
    </div>
  );
}

function JoinRow({ p }: { p: (typeof PICKUP)[number] }) {
  const [joined, setJoined] = useState(false);
  return (
    <div className="glass flex items-center gap-3 rounded-2xl p-3.5">
      <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-white/[0.05] text-2xl">{p.icon}</span>
      <div className="min-w-0 flex-1">
        <div className="text-sm font-semibold">{p.sport} · {p.need}</div>
        <div className="text-xs text-fg-dim">{p.when} · {p.venue} · by {p.host}</div>
      </div>
      <button
        onClick={() => setJoined((j) => !j)}
        className={`flex items-center gap-1.5 rounded-xl px-4 py-2 text-sm font-semibold transition-colors ${
          joined ? "bg-good/15 text-good" : "bg-gradient-to-b from-crimson-soft to-crimson text-white"
        }`}
      >
        {joined ? <><Check className="h-4 w-4" /> Joined</> : <><Plus className="h-4 w-4" /> Join</>}
      </button>
    </div>
  );
}
