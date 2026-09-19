"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  Zap, LayoutDashboard, QrCode, Utensils, Send, Users, TrendingUp,
  Activity, ArrowLeft, Download, Megaphone, Bell, Plus, Check, MapPin,
} from "lucide-react";
import { ProgressRing } from "@/components/ui/ProgressRing";
import { AnimatedNumber } from "@/components/ui/AnimatedNumber";
import { PeakHoursChart } from "@/components/admin/PeakHoursChart";
import { GYM_LIST, GYMS, levelColor } from "@/lib/mock/gyms";
import { useLiveOccupancy } from "@/lib/live";
import { MESS_MENU } from "@/lib/mock/data";
import type { GymId } from "@/lib/types";

type Tab = "dashboard" | "qr" | "mess" | "push";

const TABS: { id: Tab; label: string; icon: typeof LayoutDashboard }[] = [
  { id: "dashboard", label: "Dashboard", icon: LayoutDashboard },
  { id: "qr", label: "QR Codes", icon: QrCode },
  { id: "mess", label: "Mess Menu", icon: Utensils },
  { id: "push", label: "Push", icon: Send },
];

export default function AdminPage() {
  const [tab, setTab] = useState<Tab>("dashboard");
  return (
    <div className="min-h-screen">
      {/* top bar */}
      <header className="sticky top-0 z-40 border-b border-line backdrop-blur-xl">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-3.5">
          <div className="flex items-center gap-2.5">
            <span className="grid h-8 w-8 place-items-center rounded-lg bg-gradient-to-b from-crimson-soft to-crimson-deep text-white">
              <Zap className="h-4 w-4" fill="currentColor" />
            </span>
            <div>
              <div className="text-sm font-semibold leading-none">FitBU <span className="text-fg-faint">Admin</span></div>
              <div className="text-[10px] text-fg-faint">Bennett University</div>
            </div>
          </div>
          <Link href="/app" className="flex items-center gap-1.5 rounded-xl border border-line bg-white/[0.03] px-3.5 py-2 text-sm text-fg-dim transition-colors hover:text-fg">
            <ArrowLeft className="h-4 w-4" /> Back to app
          </Link>
        </div>
      </header>

      <div className="mx-auto max-w-6xl px-5 py-6">
        {/* tabs */}
        <div className="no-scrollbar mb-6 flex gap-2 overflow-x-auto">
          {TABS.map((t) => {
            const active = tab === t.id;
            return (
              <button
                key={t.id}
                onClick={() => setTab(t.id)}
                className={`relative flex shrink-0 items-center gap-2 rounded-2xl px-4 py-2.5 text-sm font-medium transition-colors ${active ? "text-fg" : "text-fg-faint hover:text-fg-dim"}`}
              >
                {active && <motion.span layoutId="admin-tab" className="absolute inset-0 -z-10 rounded-2xl bg-white/[0.06] ring-1 ring-line-hi" />}
                <t.icon className="h-4 w-4" /> {t.label}
              </button>
            );
          })}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={tab}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.3 }}
          >
            {tab === "dashboard" && <Dashboard />}
            {tab === "qr" && <QRTab />}
            {tab === "mess" && <MessTab />}
            {tab === "push" && <PushTab />}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}

/* ---------------------------- Dashboard --------------------------- */
function Dashboard() {
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        <AdminKpi icon={<Users className="h-4 w-4" />} label="Active students" value={<AnimatedNumber value={1284} />} delta="+82 this week" color="#e11d33" />
        <AdminKpi icon={<Activity className="h-4 w-4" />} label="Check-ins today" value={<AnimatedNumber value={417} />} delta="+11%" color="#ff6a3d" />
        <AdminKpi icon={<TrendingUp className="h-4 w-4" />} label="Peak occupancy" value="90%" delta="Sports · 7 PM" color="#f59e0b" />
        <AdminKpi icon={<Zap className="h-4 w-4" />} label="Avg. session" value="57 min" delta="+3 min" color="#34d399" />
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        {GYM_LIST.map((g) => (
          <LiveOccupancyCard key={g.id} gymId={g.id} />
        ))}
      </div>

      <div className="glass edge-light rounded-[28px] p-5">
        <div className="mb-3 flex items-center justify-between px-1">
          <h2 className="text-[13px] font-medium uppercase tracking-[0.2em] text-fg-faint">Peak Hours · Both Gyms</h2>
          <span className="text-xs text-fg-dim">Today</span>
        </div>
        <PeakHoursChart />
      </div>
    </div>
  );
}

function LiveOccupancyCard({ gymId }: { gymId: GymId }) {
  const occ = useLiveOccupancy(gymId);
  const gym = GYMS[gymId];
  const color = levelColor(occ.level);
  return (
    <div className="glass edge-light flex items-center gap-5 rounded-[28px] p-5">
      <ProgressRing percent={occ.percent} size={120} stroke={10} color={color}>
        <div className="text-center">
          <div className="tabular text-2xl font-bold"><AnimatedNumber value={occ.current} /></div>
          <div className="text-[9px] uppercase tracking-widest text-fg-faint">of {gym.capacity}</div>
        </div>
      </ProgressRing>
      <div className="flex-1">
        <div className="flex items-center gap-2">
          <MapPin className="h-4 w-4 text-fg-dim" />
          <h3 className="font-semibold">{gym.shortName}</h3>
        </div>
        <div className="tabular mt-2 text-3xl font-bold" style={{ color }}>{occ.percent}%</div>
        <div className="text-sm" style={{ color }}>{occ.level}</div>
        <div className="mt-2 text-xs text-fg-faint">
          {occ.waitMinutes === 0 ? "No wait" : `~${occ.waitMinutes} min wait`} · updates live
        </div>
      </div>
    </div>
  );
}

/* ------------------------------- QR ------------------------------- */
function QRTab() {
  return (
    <div className="grid gap-4 sm:grid-cols-2">
      {GYM_LIST.map((g) => (
        <div key={g.id} className="glass edge-light rounded-[28px] p-6 text-center">
          <div className="flex items-center justify-center gap-2">
            <span className="grid h-9 w-9 place-items-center rounded-xl bg-crimson/15 text-crimson-soft"><MapPin className="h-4 w-4" /></span>
            <h3 className="font-semibold">{g.name}</h3>
          </div>
          <p className="mt-1 text-xs text-fg-faint">{g.location}</p>
          <div className="mx-auto mt-5 grid h-52 w-52 place-items-center rounded-3xl bg-white p-4">
            <QrCode className="h-full w-full text-ink" strokeWidth={1} />
          </div>
          <p className="tabular mt-3 text-xs text-fg-faint">fitbu://checkin/{g.id}</p>
          <button className="mt-4 flex w-full items-center justify-center gap-2 rounded-2xl border border-line bg-white/[0.03] py-3 text-sm font-medium text-fg-dim transition-colors hover:text-fg">
            <Download className="h-4 w-4" /> Download QR (PNG)
          </button>
        </div>
      ))}
    </div>
  );
}

/* ------------------------------ Mess ------------------------------ */
function MessTab() {
  return (
    <div className="space-y-4">
      <div className="glass edge-light flex items-center justify-between rounded-[24px] p-5">
        <div>
          <h2 className="font-semibold">Today&apos;s Mess Menu</h2>
          <p className="text-sm text-fg-dim">Update items, protein and calories students see live.</p>
        </div>
        <button className="flex items-center gap-2 rounded-2xl bg-gradient-to-b from-crimson-soft to-crimson px-4 py-2.5 text-sm font-semibold text-white">
          <Plus className="h-4 w-4" /> Add item
        </button>
      </div>
      <div className="grid gap-4 md:grid-cols-2">
        {MESS_MENU.map((meal) => (
          <div key={meal.meal} className="glass edge-light rounded-[24px] p-5">
            <div className="flex items-center justify-between">
              <h3 className="font-semibold">{meal.meal}</h3>
              <span className="text-xs text-fg-faint">{meal.time}</span>
            </div>
            <div className="mt-3 space-y-2">
              {meal.items.map((item) => (
                <div key={item.name} className="flex items-center gap-2 rounded-xl border border-line bg-white/[0.02] px-3 py-2.5">
                  <span className="flex-1 truncate text-sm">{item.name}</span>
                  <input defaultValue={item.protein} className="tabular w-12 rounded-lg border border-line bg-white/[0.03] px-2 py-1 text-center text-xs text-fg outline-none focus:border-crimson/50" />
                  <span className="text-[10px] text-fg-faint">g</span>
                  <input defaultValue={item.calories} className="tabular w-14 rounded-lg border border-line bg-white/[0.03] px-2 py-1 text-center text-xs text-fg outline-none focus:border-crimson/50" />
                  <span className="text-[10px] text-fg-faint">cal</span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
      <button className="flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-b from-crimson-soft to-crimson py-3.5 font-semibold text-white">
        <Check className="h-5 w-5" /> Publish menu
      </button>
    </div>
  );
}

/* ------------------------------ Push ------------------------------ */
const TEMPLATES = [
  { icon: "🏋️", text: "Sports Complex is almost empty. Perfect time." },
  { icon: "📉", text: "Gym occupancy dropped below 20%. Run." },
  { icon: "🔥", text: "Your streak is at risk. Don't let yesterday beat today." },
  { icon: "🥩", text: "Today's protein intake: 48g. Your muscles are disappointed." },
];

function PushTab() {
  const [msg, setMsg] = useState("");
  const [sent, setSent] = useState(false);

  return (
    <div className="grid gap-4 lg:grid-cols-[1.1fr_1fr]">
      <div className="glass edge-light rounded-[28px] p-6">
        <div className="flex items-center gap-2">
          <Megaphone className="h-5 w-5 text-crimson-soft" />
          <h2 className="font-semibold">Compose notification</h2>
        </div>
        <textarea
          value={msg}
          onChange={(e) => { setMsg(e.target.value); setSent(false); }}
          rows={4}
          placeholder="Write a Zomato-style nudge…"
          className="mt-4 w-full resize-none rounded-2xl border border-line bg-white/[0.02] p-4 text-sm text-fg outline-none placeholder:text-fg-faint focus:border-crimson/50"
        />
        <div className="mt-3">
          <div className="mb-2 text-xs uppercase tracking-widest text-fg-faint">Quick templates</div>
          <div className="space-y-2">
            {TEMPLATES.map((t) => (
              <button
                key={t.text}
                onClick={() => { setMsg(t.text); setSent(false); }}
                className="flex w-full items-center gap-3 rounded-xl border border-line bg-white/[0.02] px-3 py-2.5 text-left text-sm transition-colors hover:bg-white/[0.04]"
              >
                <span className="text-lg">{t.icon}</span>
                <span className="flex-1 text-fg-dim">{t.text}</span>
              </button>
            ))}
          </div>
        </div>
        <button
          onClick={() => msg && setSent(true)}
          className="mt-4 flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-b from-crimson-soft to-crimson py-3.5 font-semibold text-white disabled:opacity-50"
          disabled={!msg}
        >
          {sent ? <><Check className="h-5 w-5" /> Sent to 1,284 students</> : <><Send className="h-5 w-5" /> Send notification</>}
        </button>
      </div>

      {/* preview */}
      <div className="glass edge-light rounded-[28px] p-6">
        <div className="mb-4 text-xs uppercase tracking-widest text-fg-faint">Live preview</div>
        <div className="glass-hi rounded-[24px] p-4">
          <div className="flex gap-3">
            <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-gradient-to-b from-crimson-soft to-crimson-deep text-white">
              <Bell className="h-5 w-5" />
            </span>
            <div className="min-w-0 flex-1">
              <div className="flex items-center justify-between">
                <span className="text-sm font-semibold">FitBU</span>
                <span className="text-[11px] text-fg-faint">now</span>
              </div>
              <p className="mt-0.5 text-sm text-fg-dim">
                {msg || "Your notification preview appears here."}
              </p>
            </div>
          </div>
        </div>
        <p className="mt-4 text-center text-xs text-fg-faint">
          Delivered instantly to every FitBU app on campus.
        </p>
      </div>
    </div>
  );
}

/* ------------------------------ shared ------------------------------ */
function AdminKpi({ icon, label, value, delta, color }: { icon: React.ReactNode; label: string; value: React.ReactNode; delta: string; color: string }) {
  return (
    <div className="glass edge-light rounded-[22px] p-4">
      <div className="flex items-center justify-between">
        <span className="grid h-9 w-9 place-items-center rounded-xl" style={{ background: `${color}1a`, color }}>{icon}</span>
        <span className="text-[11px] text-fg-faint">{delta}</span>
      </div>
      <div className="mt-3 text-2xl font-bold">{value}</div>
      <div className="text-xs text-fg-faint">{label}</div>
    </div>
  );
}
