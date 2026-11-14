"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Trophy, Volleyball, Footprints, Dumbbell, Utensils, BarChart3, User, QrCode } from "lucide-react";
import { SectionHeader } from "@/components/ui/Bits";

const TILES = [
  { href: "/app/leaderboard", label: "Leaderboard", icon: Trophy, color: "#ffcc33" },
  { href: "/app/sports", label: "Sports", icon: Volleyball, color: "#34d399" },
  { href: "/app/steps", label: "Steps", icon: Footprints, color: "#38bdf8" },
  { href: "/app/scan", label: "Check-in", icon: QrCode, color: "#e11d33" },
  { href: "/app/workout", label: "Workout", icon: Dumbbell, color: "#ff6a3d" },
  { href: "/app/nutrition", label: "Nutrition", icon: Utensils, color: "#a78bfa" },
  { href: "/app/analytics", label: "Analytics", icon: BarChart3, color: "#fb7185" },
  { href: "/app/profile", label: "Profile", icon: User, color: "#86efac" },
];

export function QuickAccess() {
  return (
    <section>
      <SectionHeader title="Quick Access" />
      <div className="grid grid-cols-4 gap-3">
        {TILES.map((t, i) => (
          <motion.div
            key={t.href}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.04, type: "spring", stiffness: 160, damping: 16 }}
          >
            <Link
              href={t.href}
              className="glass edge-light flex aspect-square flex-col items-center justify-center gap-2 rounded-[20px] transition-transform hover:-translate-y-1"
            >
              <span className="grid h-10 w-10 place-items-center rounded-xl" style={{ background: `${t.color}1a`, color: t.color }}>
                <t.icon className="h-5 w-5" />
              </span>
              <span className="text-[11px] font-medium text-fg-dim">{t.label}</span>
            </Link>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
