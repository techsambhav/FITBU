"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { QrCode, Check, MapPin, Users, Timer, Dumbbell, Flame, ArrowRight, Lock } from "lucide-react";
import { ProgressRing } from "@/components/ui/ProgressRing";
import { AnimatedNumber } from "@/components/ui/AnimatedNumber";
import { useSession } from "@/lib/store/session";
import { useElapsed, useMounted } from "@/lib/hooks";
import { useLiveOccupancy, useD6Status } from "@/lib/live";
import { GYMS, GYM_LIST, levelColor } from "@/lib/mock/gyms";
import { formatDuration, formatTime } from "@/lib/utils";
import type { GymId } from "@/lib/types";

type Phase = "idle" | "scanning" | "session" | "summary";

export default function ScanPage() {
  const mounted = useMounted();
  const { active, gymId, startedAt, checkIn, checkOut } = useSession();
  const [selected, setSelected] = useState<GymId>("sports-complex");
  const [phase, setPhase] = useState<Phase>("idle");
  const [summary, setSummary] = useState<{ dur: number; gym: GymId } | null>(null);

  if (!mounted) return <div className="h-screen" />;

  const currentPhase: Phase =
    phase === "scanning"
      ? "scanning"
      : phase === "summary"
        ? "summary"
        : active
          ? "session"
          : "idle";

  function startScan() {
    setPhase("scanning");
    setTimeout(() => {
      checkIn(selected);
      setPhase("session");
    }, 1900);
  }

  function endScan() {
    setPhase("scanning");
    setTimeout(() => {
      const dur = checkOut();
      setSummary({ dur, gym: gymId ?? selected });
      setPhase("summary");
    }, 1900);
  }

  return (
    <div className="mx-auto max-w-lg">
      <div className="mb-6 text-center">
        <h1 className="text-2xl font-semibold tracking-tight">QR Check-in</h1>
        <p className="mt-1 text-sm text-fg-dim">Scan the gym&apos;s code to start and end your session.</p>
      </div>

      <AnimatePresence mode="wait">
        {currentPhase === "idle" && (
          <IdleView key="idle" selected={selected} setSelected={setSelected} onScan={startScan} />
        )}
        {currentPhase === "scanning" && <ScanningView key="scan" gymId={active ? gymId! : selected} exiting={active} />}
        {currentPhase === "session" && gymId && (
          <SessionView key="session" gymId={gymId} startedAt={startedAt} onEnd={endScan} />
        )}
        {currentPhase === "summary" && summary && (
          <SummaryView key="summary" dur={summary.dur} gymId={summary.gym} onDone={() => setPhase("idle")} />
        )}
      </AnimatePresence>
    </div>
  );
}

/* ----------------------------- Idle ----------------------------- */
function IdleView({
  selected,
  setSelected,
  onScan,
}: {
  selected: GymId;
  setSelected: (g: GymId) => void;
  onScan: () => void;
}) {
  const d6 = useD6Status();
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -16 }}
      className="space-y-4"
    >
      <div className="space-y-2.5">
        {GYM_LIST.map((g) => {
          const active = selected === g.id;
          return (
            <button
              key={g.id}
              onClick={() => setSelected(g.id)}
              className={`flex w-full items-center gap-3 rounded-3xl border p-4 text-left transition-all ${
                active ? "border-crimson/50 bg-crimson/[0.08]" : "border-line bg-white/[0.02] hover:bg-white/[0.04]"
              }`}
            >
              <span className={`grid h-11 w-11 place-items-center rounded-2xl ${active ? "bg-crimson/20 text-crimson-soft" : "bg-white/[0.05] text-fg-dim"}`}>
                <MapPin className="h-5 w-5" />
              </span>
              <div className="flex-1">
                <div className="font-semibold">{g.name}</div>
                <div className="text-xs text-fg-dim">{g.location}</div>
              </div>
              <span className={`grid h-6 w-6 place-items-center rounded-full border ${active ? "border-crimson bg-crimson text-white" : "border-line"}`}>
                {active && <Check className="h-4 w-4" />}
              </span>
            </button>
          );
        })}
      </div>

      {selected === "d6-hostel" && d6.girlsOnly && (
        <div className="flex items-center gap-2 rounded-2xl border border-line bg-white/[0.03] px-4 py-3 text-xs text-fg-dim">
          <Lock className="h-3.5 w-3.5 text-crimson-soft" />
          Girls only until {formatTime(d6.cutoffHour)} — opens for everyone after.
        </div>
      )}

      {/* scanner viewport */}
      <div className="glass-hi relative mx-auto grid aspect-square w-full max-w-xs place-items-center rounded-[36px]">
        <div className="grid h-44 w-44 place-items-center rounded-3xl bg-white p-3">
          <QrCode className="h-full w-full text-ink" strokeWidth={1.2} />
        </div>
        <Corner className="left-4 top-4 rotate-0" />
        <Corner className="right-4 top-4 rotate-90" />
        <Corner className="bottom-4 right-4 rotate-180" />
        <Corner className="bottom-4 left-4 -rotate-90" />
      </div>

      <button
        onClick={onScan}
        className="flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-b from-crimson-soft to-crimson py-4 text-base font-semibold text-white shadow-[0_14px_36px_-12px_rgba(225,29,51,0.8)] transition-transform hover:scale-[1.01]"
      >
        <QrCode className="h-5 w-5" /> Scan to check in
      </button>
    </motion.div>
  );
}

function Corner({ className }: { className: string }) {
  return (
    <span
      className={`absolute h-8 w-8 rounded-tl-xl border-l-2 border-t-2 border-crimson-soft/80 ${className}`}
    />
  );
}

/* --------------------------- Scanning --------------------------- */
function ScanningView({ gymId, exiting }: { gymId: GymId; exiting: boolean }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.96 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.96 }}
      className="glass-hi relative mx-auto grid aspect-square w-full max-w-xs place-items-center overflow-hidden rounded-[36px]"
    >
      <div className="grid h-44 w-44 place-items-center rounded-3xl bg-white p-3">
        <QrCode className="h-full w-full text-ink" strokeWidth={1.2} />
      </div>
      <motion.div
        animate={{ y: [-90, 90, -90] }}
        transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
        className="absolute h-0.5 w-56 rounded-full bg-crimson-soft shadow-[0_0_20px_5px_rgba(255,77,94,0.8)]"
      />
      <div className="absolute bottom-6 text-sm text-fg-dim">
        {exiting ? "Ending" : "Verifying"} · {GYMS[gymId].shortName}…
      </div>
    </motion.div>
  );
}

/* ---------------------------- Session --------------------------- */
function SessionView({
  gymId,
  startedAt,
  onEnd,
}: {
  gymId: GymId;
  startedAt: number | null;
  onEnd: () => void;
}) {
  const elapsed = useElapsed(startedAt);
  const occ = useLiveOccupancy(gymId);
  const color = levelColor(occ.level);

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -16 }}
      className="space-y-4"
    >
      <div className="glass-hi glow-red rounded-[32px] p-6 text-center">
        <motion.span
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: "spring", stiffness: 260, damping: 16 }}
          className="mx-auto grid h-14 w-14 place-items-center rounded-full bg-good/15 text-good"
        >
          <Check className="h-7 w-7" />
        </motion.span>
        <div className="mt-3 text-sm font-medium text-good">Checked in</div>
        <div className="mt-1 text-lg font-semibold">{GYMS[gymId].name}</div>

        <div className="tabular mt-6 text-6xl font-bold text-gradient">{formatDuration(elapsed)}</div>
        <div className="mt-1 flex items-center justify-center gap-1.5 text-xs uppercase tracking-widest text-fg-faint">
          <Timer className="h-3.5 w-3.5" /> Session time
        </div>
      </div>

      <div className="grid grid-cols-3 gap-3">
        <MiniCard icon={<Users className="h-4 w-4" />} label="Inside" value={<><AnimatedNumber value={occ.current} />/{occ.capacity}</>} color={color} />
        <MiniCard icon={<Flame className="h-4 w-4" />} label="Filled" value={`${occ.percent}%`} color={color} />
        <MiniCard icon={<Dumbbell className="h-4 w-4" />} label="Status" value={occ.level.split(" ")[0]} color={color} />
      </div>

      <Link
        href="/app/workout"
        className="flex w-full items-center justify-center gap-2 rounded-2xl border border-line bg-white/[0.03] py-3.5 text-sm font-medium text-fg-dim transition-colors hover:text-fg"
      >
        <Dumbbell className="h-4 w-4" /> Log exercises while you train
      </Link>

      <button
        onClick={onEnd}
        className="flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-b from-crimson to-crimson-deep py-4 text-base font-semibold text-white transition-transform hover:scale-[1.01]"
      >
        <QrCode className="h-5 w-5" /> Scan to check out
      </button>
    </motion.div>
  );
}

function MiniCard({ icon, label, value, color }: { icon: React.ReactNode; label: string; value: React.ReactNode; color: string }) {
  return (
    <div className="rounded-2xl border border-line bg-white/[0.02] p-3 text-center">
      <span className="mx-auto grid h-8 w-8 place-items-center rounded-xl" style={{ background: `${color}1a`, color }}>{icon}</span>
      <div className="tabular mt-2 text-base font-semibold">{value}</div>
      <div className="text-[10px] uppercase tracking-widest text-fg-faint">{label}</div>
    </div>
  );
}

/* ---------------------------- Summary --------------------------- */
function SummaryView({ dur, gymId, onDone }: { dur: number; gymId: GymId; onDone: () => void }) {
  const mins = Math.max(1, Math.round(dur / 60));
  const volume = Math.round(mins * 135);
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -16 }}
      className="glass-hi rounded-[32px] p-7 text-center"
    >
      <motion.span
        initial={{ scale: 0, rotate: -20 }}
        animate={{ scale: 1, rotate: 0 }}
        transition={{ type: "spring", stiffness: 240, damping: 14 }}
        className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-gradient-to-b from-crimson-soft to-crimson text-white"
      >
        <Check className="h-8 w-8" />
      </motion.span>
      <h2 className="mt-4 text-2xl font-semibold">Session saved</h2>
      <p className="mt-1 text-sm text-fg-dim">Nice work at {GYMS[gymId].shortName}. Streak protected. 🔥</p>

      <div className="mt-6 grid grid-cols-3 gap-3">
        <Stat label="Duration" value={<><AnimatedNumber value={mins} /> min</>} />
        <Stat label="Volume" value={<><AnimatedNumber value={volume} /> kg</>} />
        <Stat label="+ Score" value="+20" />
      </div>

      <div className="mt-6 flex gap-2">
        <button onClick={onDone} className="flex-1 rounded-2xl border border-line bg-white/[0.03] py-3.5 text-sm font-medium text-fg-dim transition-colors hover:text-fg">
          Done
        </button>
        <Link href="/app" className="flex flex-[1.4] items-center justify-center gap-2 rounded-2xl bg-gradient-to-b from-crimson-soft to-crimson py-3.5 text-sm font-semibold text-white">
          Back to home <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </motion.div>
  );
}

function Stat({ label, value }: { label: string; value: React.ReactNode }) {
  return (
    <div className="rounded-2xl border border-line bg-white/[0.02] p-3.5">
      <div className="tabular text-xl font-bold">{value}</div>
      <div className="mt-0.5 text-[10px] uppercase tracking-widest text-fg-faint">{label}</div>
    </div>
  );
}
