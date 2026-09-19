"use client";

import { useCountUp } from "@/lib/hooks";
import { cn } from "@/lib/utils";

export function AnimatedNumber({
  value,
  decimals = 0,
  duration = 1.1,
  className,
  suffix,
  prefix,
}: {
  value: number;
  decimals?: number;
  duration?: number;
  className?: string;
  suffix?: string;
  prefix?: string;
}) {
  const display = useCountUp(value, duration, decimals);
  return (
    <span className={cn("tabular", className)}>
      {prefix}
      {display.toLocaleString("en-IN", {
        minimumFractionDigits: decimals,
        maximumFractionDigits: decimals,
      })}
      {suffix}
    </span>
  );
}
