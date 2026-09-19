"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { GymId } from "@/lib/types";

interface SessionState {
  active: boolean;
  gymId: GymId | null;
  startedAt: number | null;
  /** Local extra bodies the user has "added" by checking in (self + demo). */
  checkIn: (gymId: GymId) => void;
  checkOut: () => number; // returns session duration in seconds
}

export const useSession = create<SessionState>()(
  persist(
    (set, get) => ({
      active: false,
      gymId: null,
      startedAt: null,
      checkIn: (gymId) =>
        set({ active: true, gymId, startedAt: Date.now() }),
      checkOut: () => {
        const { startedAt } = get();
        const dur = startedAt ? Math.round((Date.now() - startedAt) / 1000) : 0;
        set({ active: false, gymId: null, startedAt: null });
        return dur;
      },
    }),
    { name: "fitbu-session" },
  ),
);
