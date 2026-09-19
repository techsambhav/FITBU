"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import { QrCode } from "lucide-react";
import { MOBILE_NAV } from "./nav";
import { cn } from "@/lib/utils";

export function MobileNav() {
  const pathname = usePathname();
  const scanActive = pathname === "/app/scan";
  return (
    <div className="fixed inset-x-0 bottom-0 z-50 flex justify-center pb-[max(16px,env(safe-area-inset-bottom))] lg:hidden">
      <nav className="glass-hi relative flex items-center gap-1 rounded-[28px] px-2 py-2 shadow-[0_20px_50px_-20px_rgba(0,0,0,0.9)]">
        {MOBILE_NAV.slice(0, 2).map((item) => (
          <NavButton key={item.href} item={item} pathname={pathname} />
        ))}

        <Link
          href="/app/scan"
          className={cn(
            "mx-1 grid h-14 w-14 -translate-y-3 place-items-center rounded-2xl bg-gradient-to-b from-crimson-soft to-crimson text-white shadow-[0_12px_30px_-6px_rgba(225,29,51,0.8)] transition-transform active:scale-95",
            scanActive && "ring-2 ring-white/40",
          )}
          aria-label="Scan QR"
        >
          <QrCode className="h-6 w-6" />
        </Link>

        {MOBILE_NAV.slice(2).map((item) => (
          <NavButton key={item.href} item={item} pathname={pathname} />
        ))}
      </nav>
    </div>
  );
}

function NavButton({
  item,
  pathname,
}: {
  item: (typeof MOBILE_NAV)[number];
  pathname: string;
}) {
  const active = item.href === "/app" ? pathname === "/app" : pathname.startsWith(item.href);
  return (
    <Link
      href={item.href}
      className={cn(
        "relative flex h-12 w-14 flex-col items-center justify-center gap-1 rounded-2xl text-[10px] font-medium transition-colors",
        active ? "text-fg" : "text-fg-faint",
      )}
    >
      {active && (
        <motion.span
          layoutId="mobile-active"
          className="absolute inset-0 -z-10 rounded-2xl bg-white/[0.07]"
          transition={{ type: "spring", stiffness: 350, damping: 30 }}
        />
      )}
      <item.icon className={cn("h-5 w-5", active && "text-crimson-soft")} />
      {item.label}
    </Link>
  );
}
