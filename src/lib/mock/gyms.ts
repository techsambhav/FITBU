import type {
  CrowdForecast,
  CrowdLevel,
  CrowdPoint,
  Gym,
  GymId,
  Occupancy,
  Recommendation,
} from "@/lib/types";
import { clamp, formatTime } from "@/lib/utils";

// ------------------------------------------------------------
// Gyms
// ------------------------------------------------------------
export const GYMS: Record<GymId, Gym> = {
  "sports-complex": {
    id: "sports-complex",
    name: "Sports Complex Gym",
    shortName: "Sports Complex",
    block: "K Block",
    location: "Sports Complex · K Block",
    capacity: 70,
    description: "The largest gym on campus. Open for everyone.",
    girlsOnlyBeforeHour: null,
  },
  "d6-hostel": {
    id: "d6-hostel",
    name: "D6 Hostel Gym",
    shortName: "D6 Hostel",
    block: "D6 Girls Hostel",
    location: "Basement · D6 Girls Hostel",
    capacity: 30,
    description: "A smaller gym. Girls only before 1 PM, open for everyone after.",
    girlsOnlyBeforeHour: 13,
  },
};

export const GYM_LIST: Gym[] = [GYMS["sports-complex"], GYMS["d6-hostel"]];

// ------------------------------------------------------------
// Typical hourly occupancy profiles (fraction of capacity, 0–1)
// Learned-style curves: morning + evening peaks, quiet midday.
// ------------------------------------------------------------
const PROFILE: Record<GymId, number[]> = {
  "sports-complex": [
    0.02, 0.01, 0.01, 0.01, 0.02, 0.15, 0.45, 0.6, 0.5, 0.35, 0.25, 0.2, 0.18,
    0.2, 0.24, 0.3, 0.42, 0.64, 0.86, 0.9, 0.74, 0.5, 0.3, 0.12,
  ],
  "d6-hostel": [
    0.01, 0.01, 0.0, 0.0, 0.01, 0.08, 0.3, 0.46, 0.5, 0.4, 0.3, 0.25, 0.2, 0.26,
    0.32, 0.38, 0.48, 0.56, 0.66, 0.7, 0.54, 0.35, 0.2, 0.08,
  ],
};

// Deterministic per-minute noise so occupancy "ticks" every minute
// but stays stable within the same minute.
function minuteNoise(gymId: GymId, epochMinute: number) {
  const seed = (epochMinute * 9301 + (gymId === "d6-hostel" ? 49297 : 233280)) % 233280;
  return (seed / 233280 - 0.5) * 0.08; // ±4%
}

function weekdayMultiplier(day: number) {
  // 0 Sun … 6 Sat
  if (day === 0) return 0.72;
  if (day === 6) return 0.82;
  return 1;
}

function profileAt(gymId: GymId, hour: number, minute: number) {
  const p = PROFILE[gymId];
  const h0 = Math.floor(hour) % 24;
  const h1 = (h0 + 1) % 24;
  const t = minute / 60;
  return p[h0] * (1 - t) + p[h1] * t;
}

export function occupancyPercent(gymId: GymId, now = new Date()) {
  const hour = now.getHours();
  const minute = now.getMinutes();
  const base = profileAt(gymId, hour, minute) * weekdayMultiplier(now.getDay());
  const epochMinute = Math.floor(now.getTime() / 60000);
  const noisy = base + minuteNoise(gymId, epochMinute);
  return Math.round(clamp(noisy, 0, 0.99) * 100);
}

export function crowdLevel(percent: number): CrowdLevel {
  if (percent < 12) return "Very Low";
  if (percent < 28) return "Low";
  if (percent < 45) return "Comfortable";
  if (percent < 65) return "Moderate";
  if (percent < 82) return "Busy";
  return "Very Busy";
}

export function levelColor(level: CrowdLevel): string {
  switch (level) {
    case "Very Low":
    case "Low":
      return "#34d399";
    case "Comfortable":
      return "#86efac";
    case "Moderate":
      return "#f59e0b";
    case "Busy":
      return "#fb7185";
    case "Very Busy":
      return "#e11d33";
  }
}

function waitMinutes(percent: number, capacity: number) {
  if (percent < 78) return 0;
  const over = percent - 78;
  return Math.round((over / 21) * (capacity > 50 ? 18 : 12));
}

export function getOccupancy(gymId: GymId, now = new Date()): Occupancy {
  const gym = GYMS[gymId];
  const percent = occupancyPercent(gymId, now);
  const current = Math.round((percent / 100) * gym.capacity);
  return {
    gymId,
    current,
    capacity: gym.capacity,
    percent,
    level: crowdLevel(percent),
    waitMinutes: waitMinutes(percent, gym.capacity),
    updatedAt: now.getTime(),
  };
}

function point(label: string, percent: number): CrowdPoint {
  return { label, percent, level: crowdLevel(percent) };
}

export function getForecast(gymId: GymId, now = new Date()): CrowdForecast {
  const nowPct = occupancyPercent(gymId, now);
  const in30 = occupancyPercent(gymId, new Date(now.getTime() + 30 * 60000));
  const in60 = occupancyPercent(gymId, new Date(now.getTime() + 60 * 60000));

  // Best time: lowest projected occupancy among upcoming open hours today.
  const hour = now.getHours();
  let bestHour = hour;
  let bestPct = 100;
  for (let h = Math.max(hour + 1, 6); h <= 22; h++) {
    const pct = occupancyPercent(gymId, new Date(now.getFullYear(), now.getMonth(), now.getDate(), h, 0));
    if (pct < bestPct) {
      bestPct = pct;
      bestHour = h;
    }
  }

  // Peak hour today
  let peakHour = 18;
  let peakPct = 0;
  const p = PROFILE[gymId];
  for (let h = 6; h <= 22; h++) {
    if (p[h] > peakPct) {
      peakPct = p[h];
      peakHour = h;
    }
  }

  const hourly = Array.from({ length: 24 }, (_, h) => ({
    hour: h,
    percent: Math.round(p[h] * weekdayMultiplier(now.getDay()) * 100),
  }));

  const trend = Math.abs(in60 - nowPct);
  const confidence = Math.round(clamp(92 - trend * 0.6, 74, 96));

  return {
    gymId,
    now: point("Now", nowPct),
    in30: point("30 min", in30),
    in60: point("1 hr", in60),
    bestTimeLabel: formatTime(bestHour, 10),
    bestTimeHour: bestHour,
    peakLabel: `After ${formatTime(peakHour - (peakHour > 12 ? 1 : 0))}`,
    confidence,
    hourly,
  };
}

export function isD6GirlsOnly(now = new Date()) {
  const before = GYMS["d6-hostel"].girlsOnlyBeforeHour ?? 0;
  return now.getHours() < before;
}

/** Pick the single best gym + timing recommendation for right now. */
export function getRecommendation(now = new Date()): Recommendation {
  const sc = getOccupancy("sports-complex", now);
  const d6 = getOccupancy("d6-hostel", now);

  const options = [
    { occ: sc, gym: GYMS["sports-complex"] },
    { occ: d6, gym: GYMS["d6-hostel"] },
  ].sort((a, b) => a.occ.percent - b.occ.percent);

  const best = options[0];

  if (best.occ.waitMinutes === 0 && best.occ.percent < 55) {
    return {
      gymId: best.gym.id,
      title: `${best.gym.shortName} is your best bet right now`,
      detail: `${best.occ.current}/${best.occ.capacity} inside · ${best.occ.level.toLowerCase()} crowd. Walk straight in.`,
      waitMinutes: 0,
      tone: "great",
    };
  }

  // Otherwise recommend arriving at the best upcoming window.
  const fc = getForecast(best.gym.id, now);
  return {
    gymId: best.gym.id,
    title: `${best.gym.shortName} clears up around ${fc.bestTimeLabel}`,
    detail: `It's ${best.occ.level.toLowerCase()} now (${best.occ.percent}%). Aim to arrive by ${fc.bestTimeLabel} to skip the wait.`,
    waitMinutes: best.occ.waitMinutes,
    arrivalLabel: fc.bestTimeLabel,
    tone: best.occ.percent > 70 ? "wait" : "ok",
  };
}
