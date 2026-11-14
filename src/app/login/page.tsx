"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Zap, ArrowRight, ShieldCheck, Mail, MailCheck, Check, RefreshCw } from "lucide-react";
import { EASE } from "@/lib/utils";
import { getSupabase } from "@/lib/supabase/client";

export default function LoginPage() {
  const router = useRouter();
  const [step, setStep] = useState<"email" | "sent">("email");
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [resent, setResent] = useState(false);

  const valid = /^[^\s@]+@bennett\.edu\.in$/i.test(email.trim());

  async function sendLink() {
    const supabase = getSupabase();

    // Demo fallback: no Supabase env configured → skip straight in.
    if (!supabase) {
      setTimeout(() => {
        setLoading(false);
        router.push("/app");
      }, 700);
      return { ok: true };
    }

    try {
      const { error } = await supabase.auth.signInWithOtp({
        email: email.trim(),
        options: {
          shouldCreateUser: true,
          emailRedirectTo: `${window.location.origin}/app`,
        },
      });
      setLoading(false);
      if (error) {
        setError(error.message);
        return { ok: false };
      }
      return { ok: true };
    } catch {
      // Network-level failure — usually a paused/unreachable Supabase project.
      setLoading(false);
      setError("Can't reach the server. Your Supabase project may be paused — resume it in the dashboard, then try again.");
      return { ok: false };
    }
  }

  async function submitEmail(e: React.FormEvent) {
    e.preventDefault();
    if (!valid) {
      setError("Only @bennett.edu.in emails are allowed.");
      return;
    }
    setError("");
    setLoading(true);
    const res = await sendLink();
    if (res.ok && getSupabase()) setStep("sent");
  }

  async function resend() {
    setResent(false);
    setLoading(true);
    const res = await sendLink();
    if (res.ok) setResent(true);
  }

  return (
    <div className="grid min-h-screen lg:grid-cols-2">
      {/* Left — brand panel */}
      <div className="relative hidden overflow-hidden lg:block">
        <div className="absolute inset-0 bg-[radial-gradient(80%_60%_at_30%_20%,rgba(225,29,51,0.28),transparent)]" />
        <div className="relative flex h-full flex-col justify-between p-12">
          <Link href="/" className="flex items-center gap-2.5">
            <span className="grid h-9 w-9 place-items-center rounded-xl bg-gradient-to-b from-crimson-soft to-crimson-deep text-white">
              <Zap className="h-5 w-5" fill="currentColor" />
            </span>
            <span className="text-xl font-semibold tracking-tight">
              Fit<span className="text-crimson-gradient">BU</span>
            </span>
          </Link>

          <div>
            <h1 className="max-w-md text-5xl font-semibold leading-tight tracking-tight">
              <span className="text-gradient">Train Smarter.</span>
              <br />
              <span className="text-crimson-gradient">Beat The Crowd.</span>
            </h1>
            <p className="mt-5 max-w-sm text-fg-dim">
              The fitness platform made only for Bennett students. Sign in with your
              university email to get started.
            </p>
            <div className="mt-8 flex flex-wrap gap-2">
              {["Live crowd", "AI timing", "QR check-in", "Nutrition"].map((t) => (
                <span key={t} className="rounded-full border border-line-hi bg-white/[0.04] px-3.5 py-1.5 text-sm text-fg-dim">
                  {t}
                </span>
              ))}
            </div>
          </div>

          <p className="flex items-center gap-2 text-sm text-fg-faint">
            <ShieldCheck className="h-4 w-4 text-crimson-soft" />
            Private to the Bennett University community.
          </p>
        </div>
      </div>

      {/* Right — form */}
      <div className="flex items-center justify-center px-5 py-16">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: EASE }}
          className="glass-hi w-full max-w-md rounded-[32px] p-8"
        >
          <Link href="/" className="mb-8 flex items-center gap-2.5 lg:hidden">
            <span className="grid h-9 w-9 place-items-center rounded-xl bg-gradient-to-b from-crimson-soft to-crimson-deep text-white">
              <Zap className="h-5 w-5" fill="currentColor" />
            </span>
            <span className="text-xl font-semibold tracking-tight">
              Fit<span className="text-crimson-gradient">BU</span>
            </span>
          </Link>

          <AnimatePresence mode="wait">
            {step === "email" ? (
              <motion.form
                key="email"
                initial={{ opacity: 0, x: -12 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -12 }}
                onSubmit={submitEmail}
              >
                <h2 className="text-2xl font-semibold">Welcome back</h2>
                <p className="mt-1.5 text-sm text-fg-dim">Sign in to your FitBU account.</p>

                <label className="mt-7 block text-xs font-medium uppercase tracking-widest text-fg-faint">
                  University email
                </label>
                <div className="mt-2 flex items-center gap-2.5 rounded-2xl border border-line bg-white/[0.03] px-4 focus-within:border-crimson/50">
                  <Mail className="h-4 w-4 text-fg-faint" />
                  <input
                    type="email"
                    autoFocus
                    value={email}
                    onChange={(e) => { setEmail(e.target.value); setError(""); }}
                    placeholder="you@bennett.edu.in"
                    className="h-14 flex-1 bg-transparent text-fg outline-none placeholder:text-fg-faint"
                  />
                  {valid && <Check className="h-5 w-5 text-good" />}
                </div>

                {error && <p className="mt-2 text-sm text-crimson-soft">{error}</p>}

                <button
                  type="submit"
                  disabled={loading}
                  className="mt-6 flex h-14 w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-b from-crimson-soft to-crimson text-base font-semibold text-white shadow-[0_14px_36px_-12px_rgba(225,29,51,0.8)] transition-transform hover:scale-[1.01] disabled:opacity-60"
                >
                  {loading ? "Sending link…" : <>Send sign-in link <ArrowRight className="h-5 w-5" /></>}
                </button>

                <p className="mt-5 text-center text-xs text-fg-faint">
                  No public signup — access is limited to verified Bennett students.
                </p>

                <div className="mt-5 flex items-center gap-3 text-xs text-fg-faint">
                  <span className="h-px flex-1 bg-line" /> or <span className="h-px flex-1 bg-line" />
                </div>
                <button
                  type="button"
                  onClick={() => router.push("/app")}
                  className="mt-4 w-full rounded-2xl border border-line-hi bg-white/[0.03] py-3 text-sm font-medium text-fg-dim transition-colors hover:bg-white/[0.07] hover:text-fg"
                >
                  Explore the demo →
                </button>
              </motion.form>
            ) : (
              <motion.div
                key="sent"
                initial={{ opacity: 0, x: 12 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 12 }}
              >
                <span className="grid h-14 w-14 place-items-center rounded-2xl bg-good/15 text-good">
                  <MailCheck className="h-7 w-7" />
                </span>
                <h2 className="mt-4 text-2xl font-semibold">Check your inbox</h2>
                <p className="mt-1.5 text-sm text-fg-dim">
                  We sent a sign-in link to <span className="text-fg">{email}</span>.
                  Open the email and tap <span className="text-fg">Sign in</span> to enter FitBU.
                </p>

                <div className="mt-6 rounded-2xl border border-line bg-white/[0.02] p-4 text-sm text-fg-dim">
                  Link not here? Check spam, or resend it below. It expires in a few minutes.
                </div>

                <button
                  type="button"
                  onClick={resend}
                  disabled={loading}
                  className="mt-6 flex h-12 w-full items-center justify-center gap-2 rounded-2xl border border-line-hi bg-white/[0.04] text-sm font-medium text-fg transition-colors hover:bg-white/[0.08] disabled:opacity-60"
                >
                  <RefreshCw className={`h-4 w-4 ${loading ? "animate-spin" : ""}`} />
                  {loading ? "Resending…" : resent ? "Link sent again ✓" : "Resend link"}
                </button>

                {error && <p className="mt-3 text-sm text-crimson-soft">{error}</p>}

                <button
                  type="button"
                  onClick={() => { setStep("email"); setError(""); setResent(false); }}
                  className="mt-4 w-full text-center text-sm text-fg-dim transition-colors hover:text-fg"
                >
                  ← Use a different email
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </div>
    </div>
  );
}
