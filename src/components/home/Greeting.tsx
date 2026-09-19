"use client";

import { useNow } from "@/lib/hooks";
import { greeting } from "@/lib/utils";
import { USER } from "@/lib/mock/data";
import { GlitchText } from "@/components/fx/GlitchText";

export function Greeting() {
  const now = useNow(60_000);
  // Time-dependent text renders only after the client clock is known, so the
  // server and first client render always match (no hydration mismatch).
  const dateStr = now
    ? now.toLocaleDateString("en-IN", { weekday: "long", day: "numeric", month: "long" })
    : "";
  const hello = now ? greeting(now.getHours()) : "Welcome back";
  return (
    <div className="mb-1">
      <p className="flex min-h-4 items-center gap-2 text-xs font-semibold uppercase tracking-[0.25em] text-fg-faint">
        <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-crimson-soft" />
        {dateStr}
      </p>
      <h1 className="mt-2 text-4xl uppercase leading-none sm:text-6xl">
        {hello}
        <br />
        <GlitchText text={USER.name.split(" ")[0]} className="text-crimson-gradient blood-glow" />
      </h1>
      <p className="mt-3 text-sm text-fg-dim">
        Let&apos;s beat the crowd today. Your body&apos;s ready — is the gym?
      </p>
    </div>
  );
}
