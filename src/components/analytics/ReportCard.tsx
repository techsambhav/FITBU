"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Share2, Flame, Dumbbell, Trophy, Footprints, Clock, Beef, Check } from "lucide-react";
import { Embers } from "@/components/fx/Embers";
import { AnimatedNumber } from "@/components/ui/AnimatedNumber";
import { USER } from "@/lib/mock/data";
import { YOU } from "@/lib/mock/leaderboard";

// Overall grade from the month's effort.
function grade(score: number) {
  if (score >= 90) return "S";
  if (score >= 80) return "A";
  if (score >= 65) return "B";
  if (score >= 50) return "C";
  return "D";
}

const MONTH_SCORE = 82;

export function ReportCard() {
  const [shared, setShared] = useState(false);
  const g = grade(MONTH_SCORE);

  async function share() {
    const text = `My FitBU October report card: Grade ${g}, 23 sessions, ${YOU.streak}-day streak, rank #${YOU.rank} on campus. 💪🔥`;
    try {
      if (navigator.share) {
        await navigator.share({ title: "FitBU Report Card", text });
      } else {
        await navigator.clipboard.writeText(text);
      }
      setShared(true);
      setTimeout(() => setShared(false), 2500);
    } catch {
      /* user dismissed */
    }
  }

  return (
    <div className="scanlines relative overflow-hidden rounded-[28px] border border-crimson/25 bg-gradient-to-br from-[#1a060c] to-[#0a0203] p-6">
      <div className="pointer-events-none absolute inset-0 opacity-60"><Embers density={22} /></div>
      <div className="bg-grid pointer-events-none absolute inset-0 opacity-50" />
      <div className="pointer-events-none absolute -right-12 -top-12 h-44 w-44 rounded-full bg-crimson/25 blur-3xl" />

      <div className="relative">
        <div className="flex items-start justify-between">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.3em] text-crimson-soft">October Report Card</p>
            <h2 className="mt-1 text-3xl uppercase leading-none">{USER.name}</h2>
            <p className="mt-1 text-xs text-fg-dim">{USER.department} · {USER.year}</p>
          </div>
          <div className="text-center">
            <div className="grid h-20 w-20 place-items-center rounded-2xl bg-gradient-to-br from-crimson-soft to-crimson-deep">
              <span className="text-5xl font-bold leading-none text-white blood-glow">{g}</span>
            </div>
            <div className="mt-1 text-[10px] uppercase tracking-widest text-fg-faint">Grade</div>
          </div>
        </div>

        <div className="mt-6 grid grid-cols-3 gap-3">
          <Stat icon={<Dumbbell className="h-4 w-4" />} value={<AnimatedNumber value={23} />} label="Sessions" />
          <Stat icon={<Clock className="h-4 w-4" />} value={<><AnimatedNumber value={31} />h</>} label="Gym time" />
          <Stat icon={<Flame className="h-4 w-4" />} value={<><AnimatedNumber value={YOU.streak} />d</>} label="Best streak" />
          <Stat icon={<Trophy className="h-4 w-4" />} value={<>#<AnimatedNumber value={YOU.rank} /></>} label="Campus rank" />
          <Stat icon={<Footprints className="h-4 w-4" />} value={<AnimatedNumber value={248} />} label="K steps" />
          <Stat icon={<Beef className="h-4 w-4" />} value={<><AnimatedNumber value={133} />g</>} label="Avg protein" />
        </div>

        <div className="mt-5 flex items-center justify-between gap-3">
          <p className="text-xs text-fg-dim">
            🔥 Beat <span className="font-semibold text-fg">78%</span> of campus this month. New PR: Squat 120kg.
          </p>
          <motion.button
            whileTap={{ scale: 0.95 }}
            onClick={share}
            className="flex shrink-0 items-center gap-2 rounded-2xl bg-gradient-to-b from-crimson-soft to-crimson px-4 py-2.5 text-sm font-semibold text-white shadow-[0_10px_26px_-10px_rgba(225,29,51,0.8)]"
          >
            {shared ? <><Check className="h-4 w-4" /> Copied</> : <><Share2 className="h-4 w-4" /> Share</>}
          </motion.button>
        </div>
      </div>
    </div>
  );
}

function Stat({ icon, value, label }: { icon: React.ReactNode; value: React.ReactNode; label: string }) {
  return (
    <div className="rounded-2xl border border-line bg-black/30 p-3 text-center backdrop-blur-sm">
      <span className="mx-auto grid h-8 w-8 place-items-center rounded-lg bg-crimson/15 text-crimson-soft">{icon}</span>
      <div className="tabular mt-2 text-xl font-bold">{value}</div>
      <div className="text-[10px] uppercase tracking-widest text-fg-faint">{label}</div>
    </div>
  );
}
