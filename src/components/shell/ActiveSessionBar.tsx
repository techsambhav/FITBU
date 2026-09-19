"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { Timer, Square } from "lucide-react";
import { useSession } from "@/lib/store/session";
import { useElapsed, useMounted } from "@/lib/hooks";
import { GYMS } from "@/lib/mock/gyms";
import { formatDuration } from "@/lib/utils";

export function ActiveSessionBar() {
  const mounted = useMounted();
  const pathname = usePathname();
  const { active, gymId, startedAt } = useSession();
  const elapsed = useElapsed(startedAt);

  // The scan page has its own session controls — avoid a duplicate bar there.
  if (!mounted || pathname === "/app/scan") return null;

  return (
    <AnimatePresence>
      {active && gymId && (
        <motion.div
          initial={{ y: 80, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 80, opacity: 0 }}
          transition={{ type: "spring", stiffness: 300, damping: 26 }}
          className="fixed inset-x-0 bottom-24 z-40 flex justify-center px-4 lg:bottom-6 lg:left-[248px] lg:px-8"
        >
          <div className="glass-hi glow-red flex w-full max-w-md items-center gap-3 rounded-3xl px-4 py-3">
            <span className="grid h-11 w-11 place-items-center rounded-2xl bg-crimson/15 text-crimson-soft">
              <Timer className="h-5 w-5" />
            </span>
            <div className="min-w-0 flex-1">
              <div className="truncate text-sm font-semibold">Training · {GYMS[gymId].shortName}</div>
              <div className="tabular text-xs text-fg-dim">{formatDuration(elapsed)} elapsed</div>
            </div>
            <Link
              href="/app/scan"
              className="flex items-center gap-1.5 rounded-2xl bg-white/10 px-3.5 py-2 text-sm font-medium text-fg transition-colors hover:bg-white/[0.16]"
            >
              <Square className="h-3.5 w-3.5" fill="currentColor" /> End
            </Link>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
