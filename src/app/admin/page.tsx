"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  Zap, LayoutDashboard, QrCode, Utensils, Send, Users, TrendingUp,
  Activity, ArrowLeft, Download, Megaphone, Bell, Plus, Check, MapPin,
  LineChart, ScanFace, IndianRupee, Building2, Heart, GraduationCap,
  Percent, ShieldCheck, ArrowUpRight, Clock, Dumbbell, Footprints,
} from "lucide-react";
import { ProgressRing } from "@/components/ui/ProgressRing";
import { AnimatedNumber } from "@/components/ui/AnimatedNumber";
import { PeakHoursChart } from "@/components/admin/PeakHoursChart";
import { GrowthChart, ParticipationChart, WellnessTrendChart, UtilizationHeatmap } from "@/components/admin/AdminCharts";
import { GYM_LIST, GYMS, levelColor } from "@/lib/mock/gyms";
import { useLiveOccupancy } from "@/lib/live";
import { MESS_MENU } from "@/lib/mock/data";
import { INSTITUTION, BY_HOSTEL, ROI, FACE_FEED } from "@/lib/mock/admin";
import type { GymId } from "@/lib/types";

type Tab = "dashboard" | "insights" | "attendance" | "qr" | "mess" | "push";

const TABS: { id: Tab; label: string; icon: typeof LayoutDashboard }[] = [
  { id: "dashboard", label: "Dashboard", icon: LayoutDashboard },
  { id: "insights", label: "Insights", icon: LineChart },
  { id: "attendance", label: "Attendance", icon: ScanFace },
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
            {tab === "insights" && <InsightsTab />}
            {tab === "attendance" && <AttendanceTab />}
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

/* ---------------------------- Insights ---------------------------- */
function InsightsTab() {
  const i = INSTITUTION;
  return (
    <div className="space-y-6">
      <div className="flex items-center gap-2 rounded-2xl border border-crimson/25 bg-crimson/[0.06] px-4 py-2.5 text-sm">
        <GraduationCap className="h-4 w-4 shrink-0 text-crimson-soft" />
        <span className="text-fg-dim">What the university sees — the data Bennett plans facilities &amp; student wellness with.</span>
      </div>

      {/* KPIs */}
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-3">
        <AdminKpi icon={<Users className="h-4 w-4" />} label="Active students" value={<><AnimatedNumber value={i.activeStudents} /> / {i.totalStudents.toLocaleString("en-IN")}</>} delta={`${i.participationRate}% of campus`} color="#e11d33" />
        <AdminKpi icon={<Percent className="h-4 w-4" />} label="Participation rate" value={<><AnimatedNumber value={i.participationRate} />%</>} delta="+6% vs last month" color="#ff6a3d" />
        <AdminKpi icon={<Dumbbell className="h-4 w-4" />} label="Avg sessions / student" value={<AnimatedNumber value={i.avgSessionsPerStudent} />} delta="this month" color="#f59e0b" />
        <AdminKpi icon={<Building2 className="h-4 w-4" />} label="Facility utilization" value={<><AnimatedNumber value={i.facilityUtilization} />%</>} delta={`+${ROI.utilizationUplift}% since launch`} color="#38bdf8" />
        <AdminKpi icon={<Activity className="h-4 w-4" />} label="D30 retention" value={<><AnimatedNumber value={i.retentionD30} />%</>} delta="students who stay" color="#a78bfa" />
        <AdminKpi icon={<Heart className="h-4 w-4" />} label="Wellness score" value={<AnimatedNumber value={i.wellnessScore} />} delta="student-body avg" color="#34d399" />
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        <Panel title="Active Students · Growth">
          <GrowthChart />
        </Panel>
        <Panel title="Participation by School">
          <ParticipationChart />
        </Panel>
      </div>

      <Panel title="Facility Utilization · Day × Hour">
        <UtilizationHeatmap />
      </Panel>

      <div className="grid gap-4 lg:grid-cols-[1fr_1.1fr]">
        <Panel title="Participation by Hostel">
          <div className="space-y-2.5">
            {BY_HOSTEL.map((h) => (
              <div key={h.hostel} className="flex items-center gap-3">
                <span className="w-8 text-sm font-semibold">{h.hostel}</span>
                <div className="h-2.5 flex-1 overflow-hidden rounded-full bg-white/[0.06]">
                  <div className="h-full rounded-full bg-gradient-to-r from-crimson-soft to-crimson" style={{ width: `${(h.pct / 34) * 100}%` }} />
                </div>
                <span className="tabular w-10 text-right text-sm text-fg-dim">{h.pct}%</span>
              </div>
            ))}
          </div>
        </Panel>
        <Panel title="Student-Body Wellness Trend">
          <WellnessTrendChart />
          <p className="mt-2 text-xs text-fg-faint">
            Aggregate, anonymized. Campus fitness score up <span className="text-good">+14 pts</span> in 4 months.
          </p>
        </Panel>
      </div>

      {/* ROI / business — the money shot */}
      <div className="glass-hi edge-light relative overflow-hidden rounded-[28px] p-6">
        <div className="pointer-events-none absolute -right-10 -top-10 h-40 w-40 rounded-full bg-crimson/20 blur-3xl" />
        <div className="relative">
          <div className="mb-4 flex items-center gap-2">
            <IndianRupee className="h-5 w-5 text-crimson-soft" />
            <h2 className="font-semibold">Value to Bennett</h2>
          </div>
          <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
            <RoiTile value={`₹${(ROI.licenseValue / 100000).toFixed(1)}L`} label="Platform license / yr" good />
            <RoiTile value={`₹${(ROI.sponsorValue / 100000).toFixed(1)}L`} label="Sponsorship potential / yr" good />
            <RoiTile value={`+${ROI.utilizationUplift}%`} label="Facility usage uplift" good />
            <RoiTile value={`₹${ROI.hardwareCost}`} label="New hardware cost" good />
          </div>
          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            <div className="flex items-center gap-3 rounded-2xl border border-line bg-white/[0.02] p-4">
              <ScanFace className="h-5 w-5 shrink-0 text-crimson-soft" />
              <p className="text-sm text-fg-dim">
                Runs on the gym&apos;s <span className="text-fg">existing face-recognition</span> — zero new hardware to buy.
              </p>
            </div>
            <div className="flex items-center gap-3 rounded-2xl border border-line bg-white/[0.02] p-4">
              <Heart className="h-5 w-5 shrink-0 text-good" />
              <p className="text-sm text-fg-dim">
                <span className="text-fg">{ROI.injuriesFlagged} overtraining/injury risks</span> flagged early this month — duty-of-care value.
              </p>
            </div>
          </div>
          <p className="mt-4 text-xs text-fg-faint">
            Software cost to run: <span className="text-fg">₹{ROI.softwareCostMonthly.toLocaleString("en-IN")}/month</span> — less than one staff salary, fully scalable across campuses.
          </p>
        </div>
      </div>
    </div>
  );
}

function Panel({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="glass edge-light rounded-[24px] p-5">
      <h2 className="mb-3 text-[13px] font-medium uppercase tracking-[0.2em] text-fg-faint">{title}</h2>
      {children}
    </div>
  );
}

function RoiTile({ value, label, good }: { value: string; label: string; good?: boolean }) {
  return (
    <div className="rounded-2xl border border-line bg-white/[0.02] p-4">
      <div className={`tabular text-2xl font-bold ${good ? "text-good" : ""}`}>{value}</div>
      <div className="mt-0.5 text-[11px] text-fg-faint">{label}</div>
    </div>
  );
}

/* --------------------------- Attendance --------------------------- */
function AttendanceTab() {
  const inCount = FACE_FEED.filter((f) => f.dir === "in").length;
  return (
    <div className="space-y-5">
      {/* connection status */}
      <div className="glass-hi edge-light flex flex-wrap items-center gap-4 rounded-[24px] p-5">
        <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-good/15 text-good">
          <ScanFace className="h-6 w-6" />
        </span>
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-2">
            <h2 className="font-semibold">Campus Face-Recognition</h2>
            <span className="flex items-center gap-1 rounded-full bg-good/15 px-2.5 py-0.5 text-[11px] font-semibold text-good">
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-good" /> Connected
            </span>
          </div>
          <p className="mt-1 text-sm text-fg-dim">
            Students are checked in automatically as they walk in — no scanning, no friction.
          </p>
        </div>
        <div className="flex items-center gap-2 rounded-2xl border border-line bg-white/[0.02] px-4 py-2.5 text-xs text-fg-dim">
          <ShieldCheck className="h-4 w-4 text-good" />
          FitBU reads attendance events only — <span className="text-fg">never face images</span>.
        </div>
      </div>

      {/* stats */}
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        <AdminKpi icon={<ScanFace className="h-4 w-4" />} label="Face check-ins today" value={<AnimatedNumber value={417} />} delta="auto-logged" color="#e11d33" />
        <AdminKpi icon={<Users className="h-4 w-4" />} label="Unique students" value={<AnimatedNumber value={286} />} delta="today" color="#ff6a3d" />
        <AdminKpi icon={<Clock className="h-4 w-4" />} label="Avg entry time" value="6:42 PM" delta="peak window" color="#f59e0b" />
        <AdminKpi icon={<Footprints className="h-4 w-4" />} label="Currently inside" value={<AnimatedNumber value={inCount * 11} />} delta="across gyms" color="#34d399" />
      </div>

      {/* live feed */}
      <div className="glass edge-light rounded-[24px] p-5">
        <div className="mb-3 flex items-center justify-between">
          <h2 className="text-[13px] font-medium uppercase tracking-[0.2em] text-fg-faint">Live Attendance Feed</h2>
          <span className="flex items-center gap-1.5 text-xs text-crimson-soft"><span className="h-1.5 w-1.5 animate-pulse rounded-full bg-crimson-soft" /> Live</span>
        </div>
        <div className="space-y-2">
          {FACE_FEED.map((f, idx) => (
            <motion.div
              key={f.id + idx}
              initial={{ opacity: 0, x: -12 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: idx * 0.06 }}
              className="flex items-center gap-3 rounded-2xl border border-line bg-white/[0.02] px-4 py-3"
            >
              <span className={`grid h-9 w-9 shrink-0 place-items-center rounded-xl ${f.dir === "in" ? "bg-good/15 text-good" : "bg-crimson/15 text-crimson-soft"}`}>
                {f.dir === "in" ? <ArrowUpRight className="h-4 w-4" /> : <ArrowUpRight className="h-4 w-4 rotate-90" />}
              </span>
              <div className="min-w-0 flex-1">
                <div className="tabular text-sm font-semibold">{f.id}</div>
                <div className="text-xs text-fg-faint">{f.gym}</div>
              </div>
              <span className={`text-xs font-medium ${f.dir === "in" ? "text-good" : "text-crimson-soft"}`}>
                {f.dir === "in" ? "Checked in" : "Checked out"}
              </span>
              <span className="w-16 text-right text-[11px] text-fg-faint">{f.ago}</span>
            </motion.div>
          ))}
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
