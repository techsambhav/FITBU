"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  QrCode,
  Users,
  Brain,
  Dumbbell,
  Utensils,
  Bell,
  BarChart3,
  ShieldCheck,
  MapPin,
  Zap,
  ScanLine,
  Activity,
} from "lucide-react";
import { LandingNav } from "@/components/landing/LandingNav";
import { PhoneMock } from "@/components/landing/PhoneMock";
import { GYM_LIST } from "@/lib/mock/gyms";
import { EASE } from "@/lib/utils";

const fadeUp = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-80px" },
  transition: { duration: 0.6, ease: EASE },
};

const FEATURES = [
  { icon: Users, title: "Live occupancy", body: "See exactly how full each gym is, updated every minute. No more wasted trips.", color: "#e11d33" },
  { icon: Brain, title: "AI crowd prediction", body: "Know the crowd 30 and 60 minutes ahead using time, weekday, and exam-week patterns.", color: "#ff6a3d" },
  { icon: QrCode, title: "QR check-in", body: "Scan on the way in, scan on the way out. Occupancy and your session track themselves.", color: "#f59e0b" },
  { icon: Dumbbell, title: "Workout tracker", body: "Plans, sets, reps, rest, PRs and full history — built for people who actually lift.", color: "#34d399" },
  { icon: Utensils, title: "Mess-aware nutrition", body: "Today's mess menu with protein and calories. Log what you ate in two taps.", color: "#38bdf8" },
  { icon: Bell, title: "Notifications that hit", body: "\"Only 14 inside Sports Complex. Go now.\" The nudge that actually gets you moving.", color: "#a78bfa" },
];

export default function Landing() {
  return (
    <div className="relative">
      <LandingNav />

      {/* ---------------- HERO ---------------- */}
      <section className="relative mx-auto flex max-w-6xl flex-col items-center px-5 pt-36 text-center sm:pt-44">
        <motion.div {...fadeUp}>
          <span className="inline-flex items-center gap-2 rounded-full border border-line-hi bg-white/[0.04] px-4 py-1.5 text-xs text-fg-dim">
            <ShieldCheck className="h-3.5 w-3.5 text-crimson-soft" />
            Exclusively for <span className="font-semibold text-fg">@bennett.edu.in</span>
          </span>
        </motion.div>

        <motion.h1
          {...fadeUp}
          transition={{ ...fadeUp.transition, delay: 0.08 }}
          className="mt-6 max-w-4xl text-5xl font-semibold leading-[1.02] tracking-tight sm:text-7xl"
        >
          <span className="text-gradient">Train Smarter.</span>
          <br />
          <span className="text-crimson-gradient">Beat The Crowd.</span>
        </motion.h1>

        <motion.p
          {...fadeUp}
          transition={{ ...fadeUp.transition, delay: 0.16 }}
          className="mt-6 max-w-xl text-lg text-fg-dim"
        >
          The AI-powered fitness platform built for Bennett University. Live gym crowds,
          smart timing, QR attendance, and everything you track — in one beautiful app.
        </motion.p>

        <motion.div
          {...fadeUp}
          transition={{ ...fadeUp.transition, delay: 0.24 }}
          className="mt-9 flex flex-col items-center gap-3 sm:flex-row"
        >
          <Link
            href="/app"
            className="group flex items-center gap-2 rounded-2xl bg-gradient-to-b from-crimson-soft to-crimson px-7 py-3.5 text-base font-semibold text-white shadow-[0_16px_44px_-12px_rgba(225,29,51,0.8)] transition-transform hover:scale-[1.03]"
          >
            Launch FitBU
            <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
          </Link>
          <Link
            href="/login"
            className="glass-hi flex items-center gap-2 rounded-2xl px-7 py-3.5 text-base font-medium text-fg transition-colors hover:bg-white/10"
          >
            <ScanLine className="h-5 w-5" /> See the demo
          </Link>
        </motion.div>

        <div className="mt-16 sm:mt-20">
          <PhoneMock />
        </div>

        <div className="mt-16 grid w-full max-w-3xl grid-cols-3 gap-4 border-t border-line pt-8">
          {[
            { v: "2", l: "Campus gyms live", suffix: "" },
            { v: "100", l: "Capacity tracked", suffix: "+" },
            { v: "1", l: "Minute refresh", suffix: "" },
          ].map((s) => (
            <div key={s.l}>
              <div className="tabular text-3xl font-bold text-gradient sm:text-4xl">
                {s.v}{s.suffix}
              </div>
              <div className="mt-1 text-xs text-fg-faint sm:text-sm">{s.l}</div>
            </div>
          ))}
        </div>
      </section>

      {/* ---------------- FEATURES ---------------- */}
      <section id="features" className="mx-auto max-w-6xl px-5 pt-32">
        <motion.div {...fadeUp} className="mx-auto max-w-2xl text-center">
          <span className="text-xs font-semibold uppercase tracking-[0.25em] text-crimson-soft">Everything in one place</span>
          <h2 className="mt-3 text-4xl font-semibold tracking-tight sm:text-5xl">
            Built for how students <span className="text-crimson-gradient">actually train</span>
          </h2>
        </motion.div>

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map((f, i) => (
            <motion.div
              key={f.title}
              {...fadeUp}
              transition={{ ...fadeUp.transition, delay: i * 0.05 }}
              whileHover={{ y: -6 }}
              className="glass edge-light group relative overflow-hidden rounded-[28px] p-6"
            >
              <div
                className="pointer-events-none absolute -right-8 -top-8 h-28 w-28 rounded-full opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-40"
                style={{ background: f.color }}
              />
              <span
                className="grid h-12 w-12 place-items-center rounded-2xl"
                style={{ background: `${f.color}1a`, color: f.color }}
              >
                <f.icon className="h-6 w-6" />
              </span>
              <h3 className="mt-4 text-lg font-semibold">{f.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-fg-dim">{f.body}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ---------------- QR DEMO ---------------- */}
      <section id="qr" className="mx-auto max-w-6xl px-5 pt-32">
        <div className="glass-hi relative overflow-hidden rounded-[36px] p-8 sm:p-12">
          <div className="pointer-events-none absolute -right-20 -top-20 h-72 w-72 rounded-full bg-crimson/20 blur-3xl" />
          <div className="relative grid items-center gap-10 lg:grid-cols-2">
            <div>
              <span className="text-xs font-semibold uppercase tracking-[0.25em] text-crimson-soft">The main event</span>
              <h2 className="mt-3 text-4xl font-semibold tracking-tight">Scan. Train. Done.</h2>
              <p className="mt-4 text-fg-dim">
                Every gym has its own QR. One scan checks you in and starts your session — the next scan
                checks you out and saves it. Occupancy updates for everyone, instantly.
              </p>
              <div className="mt-8 space-y-3">
                {[
                  { n: "1", t: "Scan the gym QR", d: "Occupancy +1, workout timer starts." },
                  { n: "2", t: "Train your session", d: "Live occupancy visible to the whole campus." },
                  { n: "3", t: "Scan on the way out", d: "Occupancy −1, session saved to your history." },
                ].map((s) => (
                  <div key={s.n} className="flex items-start gap-3.5">
                    <span className="tabular grid h-8 w-8 shrink-0 place-items-center rounded-xl bg-crimson/15 text-sm font-semibold text-crimson-soft">
                      {s.n}
                    </span>
                    <div>
                      <div className="font-medium">{s.t}</div>
                      <div className="text-sm text-fg-dim">{s.d}</div>
                    </div>
                  </div>
                ))}
              </div>
              <Link
                href="/app/scan"
                className="mt-8 inline-flex items-center gap-2 rounded-2xl bg-gradient-to-b from-crimson-soft to-crimson px-6 py-3 font-semibold text-white shadow-[0_12px_32px_-10px_rgba(225,29,51,0.7)]"
              >
                <QrCode className="h-5 w-5" /> Try the scanner
              </Link>
            </div>

            <div className="flex justify-center">
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ type: "spring", stiffness: 120, damping: 16 }}
                className="glass relative grid h-64 w-64 place-items-center rounded-[36px] border border-line-hi"
              >
                <div className="grid h-40 w-40 place-items-center rounded-3xl bg-white p-3">
                  <QrCode className="h-full w-full text-ink" strokeWidth={1.2} />
                </div>
                <motion.div
                  animate={{ y: [-70, 70, -70] }}
                  transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                  className="absolute h-0.5 w-44 rounded-full bg-crimson-soft shadow-[0_0_16px_4px_rgba(255,77,94,0.7)]"
                />
                <div className="absolute bottom-5 flex items-center gap-1.5 text-xs text-fg-dim">
                  <Activity className="h-3.5 w-3.5 text-crimson-soft" /> Sports Complex · K Block
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* ---------------- GYMS ---------------- */}
      <section id="gyms" className="mx-auto max-w-6xl px-5 pt-32">
        <motion.div {...fadeUp} className="mx-auto max-w-2xl text-center">
          <span className="text-xs font-semibold uppercase tracking-[0.25em] text-crimson-soft">On your campus</span>
          <h2 className="mt-3 text-4xl font-semibold tracking-tight sm:text-5xl">Two gyms. One smart app.</h2>
        </motion.div>
        <div className="mt-12 grid gap-4 sm:grid-cols-2">
          {GYM_LIST.map((g, i) => (
            <motion.div
              key={g.id}
              {...fadeUp}
              transition={{ ...fadeUp.transition, delay: i * 0.08 }}
              className="glass edge-light relative overflow-hidden rounded-[28px] p-6"
            >
              <div className="flex items-start justify-between">
                <span className="grid h-11 w-11 place-items-center rounded-2xl bg-crimson/15 text-crimson-soft">
                  <MapPin className="h-5 w-5" />
                </span>
                <span className="tabular text-sm text-fg-faint">Cap. {g.capacity}</span>
              </div>
              <h3 className="mt-4 text-xl font-semibold">{g.name}</h3>
              <p className="mt-1 text-sm text-fg-dim">{g.location}</p>
              <p className="mt-3 text-sm leading-relaxed text-fg-dim">{g.description}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ---------------- CTA ---------------- */}
      <section className="mx-auto max-w-4xl px-5 pt-32 pb-24 text-center">
        <motion.div {...fadeUp} className="glass-hi relative overflow-hidden rounded-[36px] p-12">
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(60%_80%_at_50%_0%,rgba(225,29,51,0.25),transparent)]" />
          <div className="relative">
            <span className="mx-auto grid h-14 w-14 place-items-center rounded-2xl bg-gradient-to-b from-crimson-soft to-crimson-deep text-white">
              <Zap className="h-7 w-7" fill="currentColor" />
            </span>
            <h2 className="mt-6 text-4xl font-semibold tracking-tight sm:text-5xl">
              Stop guessing. <span className="text-crimson-gradient">Start training.</span>
            </h2>
            <p className="mx-auto mt-4 max-w-md text-fg-dim">
              Join the students already beating the crowd every single day.
            </p>
            <Link
              href="/app"
              className="mt-8 inline-flex items-center gap-2 rounded-2xl bg-gradient-to-b from-crimson-soft to-crimson px-8 py-4 text-base font-semibold text-white shadow-[0_16px_44px_-12px_rgba(225,29,51,0.8)] transition-transform hover:scale-[1.03]"
            >
              Launch FitBU <ArrowRight className="h-5 w-5" />
            </Link>
          </div>
        </motion.div>
      </section>

      {/* ---------------- FOOTER ---------------- */}
      <footer className="border-t border-line px-5 py-10">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 text-sm text-fg-faint sm:flex-row">
          <div className="flex items-center gap-2">
            <span className="grid h-7 w-7 place-items-center rounded-lg bg-gradient-to-b from-crimson-soft to-crimson-deep text-white">
              <Zap className="h-3.5 w-3.5" fill="currentColor" />
            </span>
            <span className="font-semibold text-fg-dim">FitBU</span>
            <span>· Bennett University</span>
          </div>
          <div className="flex items-center gap-2">
            <BarChart3 className="h-4 w-4" />
            Built for students, by students.
          </div>
        </div>
      </footer>
    </div>
  );
}
