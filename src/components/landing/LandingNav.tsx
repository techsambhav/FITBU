"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Zap } from "lucide-react";
import { EASE } from "@/lib/utils";

export function LandingNav() {
  return (
    <motion.header
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: EASE }}
      className="fixed inset-x-0 top-0 z-50 flex justify-center px-4 pt-4"
    >
      <nav className="glass-hi flex w-full max-w-5xl items-center justify-between rounded-2xl px-4 py-2.5">
        <Link href="/" className="flex items-center gap-2">
          <span className="grid h-8 w-8 place-items-center rounded-lg bg-gradient-to-b from-crimson-soft to-crimson-deep text-white">
            <Zap className="h-4 w-4" fill="currentColor" />
          </span>
          <span className="text-lg font-semibold tracking-tight">
            Fit<span className="text-crimson-gradient">BU</span>
          </span>
        </Link>
        <div className="hidden items-center gap-7 text-sm text-fg-dim sm:flex">
          <a href="#features" className="transition-colors hover:text-fg">Features</a>
          <a href="#gyms" className="transition-colors hover:text-fg">Gyms</a>
          <a href="#qr" className="transition-colors hover:text-fg">How it works</a>
        </div>
        <div className="flex items-center gap-2">
          <Link href="/login" className="hidden px-4 py-2 text-sm text-fg-dim transition-colors hover:text-fg sm:block">
            Sign in
          </Link>
          <Link
            href="/app"
            className="rounded-xl bg-gradient-to-b from-crimson-soft to-crimson px-4 py-2 text-sm font-semibold text-white shadow-[0_8px_20px_-8px_rgba(225,29,51,0.7)] transition-transform hover:scale-[1.03]"
          >
            Open App
          </Link>
        </div>
      </nav>
    </motion.header>
  );
}
