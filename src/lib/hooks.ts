"use client";

import { useEffect, useRef, useState } from "react";
import { animate } from "framer-motion";
import { EASE } from "@/lib/utils";

/** Returns a Date that updates every `intervalMs` (default 60s). SSR-safe. */
export function useNow(intervalMs = 60_000) {
  const [now, setNow] = useState<Date | null>(null);
  useEffect(() => {
    setNow(new Date());
    const id = setInterval(() => setNow(new Date()), intervalMs);
    return () => clearInterval(id);
  }, [intervalMs]);
  return now;
}

/** True once mounted on the client — avoids hydration mismatches for live data. */
export function useMounted() {
  const [m, setM] = useState(false);
  useEffect(() => setM(true), []);
  return m;
}

/** Live-ticking seconds counter from a start epoch. */
export function useElapsed(startedAt: number | null) {
  const [elapsed, setElapsed] = useState(0);
  useEffect(() => {
    if (!startedAt) {
      setElapsed(0);
      return;
    }
    const tick = () => setElapsed(Math.round((Date.now() - startedAt) / 1000));
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, [startedAt]);
  return elapsed;
}

/** Smoothly animates a numeric value; returns the current display value. */
export function useCountUp(value: number, duration = 1.1, decimals = 0) {
  const [display, setDisplay] = useState(0);
  const prev = useRef(0);
  useEffect(() => {
    const controls = animate(prev.current, value, {
      duration,
      ease: EASE,
      onUpdate: (v) => setDisplay(+v.toFixed(decimals)),
    });
    prev.current = value;
    return () => controls.stop();
  }, [value, duration, decimals]);
  return display;
}
