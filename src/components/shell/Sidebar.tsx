"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import { QrCode, Zap } from "lucide-react";
import { NAV } from "./nav";
import { cn } from "@/lib/utils";

export function Sidebar() {
  const pathname = usePathname();
  return (
    <aside className="fixed left-0 top-0 z-40 hidden h-screen w-[248px] flex-col border-r border-line px-4 py-6 lg:flex">
      <Link href="/app" className="mb-8 flex items-center gap-2.5 px-2">
        <span className="grid h-9 w-9 place-items-center rounded-xl bg-gradient-to-b from-crimson-soft to-crimson-deep text-white shadow-[0_8px_20px_-6px_rgba(225,29,51,0.7)]">
          <Zap className="h-5 w-5" fill="currentColor" />
        </span>
        <span className="text-xl font-semibold tracking-tight">
          Fit<span className="text-crimson-gradient">BU</span>
        </span>
      </Link>

      <nav className="flex flex-1 flex-col gap-1">
        {NAV.map((item) => {
          const active =
            item.href === "/app" ? pathname === "/app" : pathname.startsWith(item.href);
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "group relative flex items-center gap-3 rounded-2xl px-3.5 py-3 text-sm font-medium transition-colors",
                active ? "text-fg" : "text-fg-faint hover:text-fg-dim",
              )}
            >
              {active && (
                <motion.span
                  layoutId="side-active"
                  className="absolute inset-0 -z-10 rounded-2xl bg-white/[0.06] ring-1 ring-line-hi"
                  transition={{ type: "spring", stiffness: 350, damping: 30 }}
                />
              )}
              <item.icon className={cn("h-[18px] w-[18px]", active && "text-crimson-soft")} />
              {item.label}
            </Link>
          );
        })}
      </nav>

      <Link
        href="/app/scan"
        className="mt-4 flex items-center justify-center gap-2 rounded-2xl bg-gradient-to-b from-crimson-soft to-crimson px-4 py-3.5 text-sm font-semibold text-white shadow-[0_10px_30px_-8px_rgba(225,29,51,0.6)] transition-transform hover:scale-[1.02]"
      >
        <QrCode className="h-[18px] w-[18px]" />
        Scan to Check-in
      </Link>

      <Link
        href="/admin"
        className="mt-3 px-3 text-center text-xs text-fg-faint transition-colors hover:text-fg-dim"
      >
        Admin Panel →
      </Link>
    </aside>
  );
}
