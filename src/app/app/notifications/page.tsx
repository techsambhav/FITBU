"use client";

import { motion } from "framer-motion";
import { Bell } from "lucide-react";
import { NOTIFICATIONS } from "@/lib/mock/data";

const toneColor: Record<string, string> = {
  crowd: "#e11d33",
  streak: "#ff6a3d",
  nutrition: "#34d399",
  system: "#38bdf8",
};

export default function NotificationsPage() {
  return (
    <div className="mx-auto max-w-2xl space-y-5">
      <div className="flex items-center gap-3">
        <span className="grid h-11 w-11 place-items-center rounded-2xl bg-crimson/15 text-crimson-soft">
          <Bell className="h-5 w-5" />
        </span>
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">Notifications</h1>
          <p className="text-sm text-fg-dim">Smart nudges to keep you moving.</p>
        </div>
      </div>

      <div className="space-y-3">
        {NOTIFICATIONS.map((n, i) => (
          <motion.div
            key={n.id}
            initial={{ opacity: 0, x: -16 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.06, type: "spring", stiffness: 160, damping: 18 }}
            className={`glass edge-light relative flex gap-3.5 rounded-[24px] p-4 ${n.unread ? "" : "opacity-70"}`}
          >
            <span
              className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl text-2xl"
              style={{ background: `${toneColor[n.tone]}14` }}
            >
              {n.icon}
            </span>
            <div className="min-w-0 flex-1">
              <div className="flex items-start justify-between gap-2">
                <h3 className="font-semibold leading-tight">{n.title}</h3>
                <span className="shrink-0 text-[11px] text-fg-faint">{n.time}</span>
              </div>
              <p className="mt-1 text-sm leading-relaxed text-fg-dim">{n.body}</p>
            </div>
            {n.unread && <span className="absolute right-4 top-4 h-2 w-2 rounded-full" style={{ background: toneColor[n.tone] }} />}
          </motion.div>
        ))}
      </div>
    </div>
  );
}
