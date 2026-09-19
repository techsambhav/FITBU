"use client";

import Link from "next/link";
import { Bell, Flame, Zap } from "lucide-react";
import { USER } from "@/lib/mock/data";

export function MobileHeader() {
  return (
    <header className="sticky top-0 z-40 flex items-center justify-between px-5 py-3.5 backdrop-blur-xl lg:hidden">
      <Link href="/app" className="flex items-center gap-2">
        <span className="grid h-8 w-8 place-items-center rounded-lg bg-gradient-to-b from-crimson-soft to-crimson-deep text-white">
          <Zap className="h-4 w-4" fill="currentColor" />
        </span>
        <span className="text-lg font-semibold tracking-tight">
          Fit<span className="text-crimson-gradient">BU</span>
        </span>
      </Link>
      <div className="flex items-center gap-2">
        <span className="flex items-center gap-1.5 rounded-full border border-line bg-white/[0.04] px-3 py-1.5 text-sm font-semibold">
          <Flame className="h-4 w-4 text-ember" />
          {USER.streak}
        </span>
        <Link
          href="/app/notifications"
          className="relative grid h-9 w-9 place-items-center rounded-full border border-line bg-white/[0.04]"
        >
          <Bell className="h-[18px] w-[18px] text-fg-dim" />
          <span className="absolute right-2 top-2 h-1.5 w-1.5 rounded-full bg-crimson" />
        </Link>
      </div>
    </header>
  );
}
