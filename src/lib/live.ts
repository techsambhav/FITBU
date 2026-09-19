"use client";

import { useMemo } from "react";
import { useNow } from "@/lib/hooks";
import { useSession } from "@/lib/store/session";
import {
  GYMS,
  crowdLevel,
  getForecast,
  getOccupancy,
  getRecommendation,
} from "@/lib/mock/gyms";
import type { GymId } from "@/lib/types";

/** Live occupancy for a gym, ticking each minute, +1 when the user is checked in there. */
export function useLiveOccupancy(gymId: GymId) {
  const now = useNow(60_000);
  const { active, gymId: activeGym } = useSession();
  return useMemo(() => {
    const ref = now ?? new Date();
    const base = getOccupancy(gymId, ref);
    const selfHere = active && activeGym === gymId ? 1 : 0;
    const current = Math.min(base.capacity, base.current + selfHere);
    const percent = Math.round((current / base.capacity) * 100);
    return {
      ...base,
      current,
      percent,
      level: crowdLevel(percent),
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [gymId, now, active, activeGym]);
}

export function useForecast(gymId: GymId) {
  const now = useNow(60_000);
  return useMemo(() => getForecast(gymId, now ?? new Date()), [gymId, now]);
}

export function useRecommendation() {
  const now = useNow(60_000);
  return useMemo(() => getRecommendation(now ?? new Date()), [now]);
}

export function useD6Status() {
  const now = useNow(60_000);
  return useMemo(() => {
    const ref = now ?? new Date();
    const before = GYMS["d6-hostel"].girlsOnlyBeforeHour ?? 0;
    return { girlsOnly: ref.getHours() < before, cutoffHour: before };
  }, [now]);
}
