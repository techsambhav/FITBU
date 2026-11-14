// ============================================================
// FitBU — Domain types
// These mirror the Supabase schema (see supabase/schema.sql).
// The mock services below implement the same shapes so the UI
// can swap to real Supabase queries without changing components.
// ============================================================

export type GymId = "sports-complex" | "d6-hostel";

export type CrowdLevel =
  | "Very Low"
  | "Low"
  | "Comfortable"
  | "Moderate"
  | "Busy"
  | "Very Busy";

export interface Gym {
  id: GymId;
  name: string;
  shortName: string;
  block: string;
  location: string;
  capacity: number;
  description: string;
  /** D6 is girls-only before this hour (24h). null = no restriction. */
  girlsOnlyBeforeHour: number | null;
}

export interface Occupancy {
  gymId: GymId;
  current: number;
  capacity: number;
  percent: number; // 0-100
  level: CrowdLevel;
  waitMinutes: number;
  updatedAt: number; // epoch ms
}

export interface CrowdPoint {
  label: string; // "Now", "30 min", "1 hr"
  percent: number;
  level: CrowdLevel;
}

export interface CrowdForecast {
  gymId: GymId;
  now: CrowdPoint;
  in30: CrowdPoint;
  in60: CrowdPoint;
  bestTimeLabel: string; // e.g. "2:20 PM"
  bestTimeHour: number;
  peakLabel: string; // e.g. "After 6 PM"
  confidence: number; // 0-100
  /** Hourly percent profile for the whole day (24 entries). */
  hourly: { hour: number; percent: number }[];
}

export interface Recommendation {
  gymId: GymId;
  title: string;
  detail: string;
  waitMinutes: number;
  arrivalLabel?: string;
  tone: "great" | "ok" | "wait";
}

export interface UserProfile {
  id: string;
  name: string;
  email: string;
  department: string;
  year: string;
  heightCm: number;
  weightKg: number;
  targetWeightKg: number;
  goal: "Muscle Gain" | "Fat Loss" | "Strength" | "Maintenance";
  streak: number;
  totalVisits: number;
  avatarInitials: string;
}

export interface DailyStats {
  date: string; // yyyy-mm-dd
  proteinGoal: number;
  protein: number;
  calorieGoal: number;
  calories: number;
  carbs: number;
  fat: number;
  waterGoal: number; // glasses
  water: number;
  steps: number;
  stepsGoal: number;
  sleepHours: number;
  fitnessScore: number;
}

export interface Exercise {
  id: string;
  name: string;
  muscle: string;
  sets: number;
  reps: number;
  weightKg: number;
  restSec: number;
  pr?: number;
}

export interface WorkoutPlan {
  id: string;
  name: string;
  focus: string;
  accent: string; // hex
  estMinutes: number;
  exercises: Exercise[];
}

export interface WorkoutSession {
  id: string;
  gymId: GymId;
  date: string;
  durationSec: number;
  volumeKg: number;
  planName: string;
}

export interface MessMeal {
  meal: "Breakfast" | "Lunch" | "Snacks" | "Dinner";
  time: string;
  items: { name: string; protein: number; calories: number; veg: boolean }[];
}

export interface AppNotification {
  id: string;
  icon: string; // emoji
  title: string;
  body: string;
  time: string;
  tone: "crowd" | "streak" | "nutrition" | "system";
  unread: boolean;
}

export interface GymSessionState {
  active: boolean;
  gymId: GymId | null;
  startedAt: number | null;
}

// ============================================================
// Leaderboard + Rewards
// ============================================================
export interface LeaderboardEntry {
  rank: number;
  id: string;
  name: string;
  initials: string;
  department: string;
  hostel: string;
  points: number;
  streak: number;
  hours: number;      // total gym hours this month
  sessions: number;   // check-ins this month
  up: boolean;        // moved up vs last period
  you?: boolean;
}

export interface Reward {
  rankRange: string;  // "1st", "Top 3", "Top 10"
  title: string;
  detail: string;
  icon: string;       // emoji
}

// ============================================================
// Steps / Movement
// ============================================================
export interface StepDay {
  day: string;
  steps: number;
}

export interface HostelSteps {
  hostel: string;
  avgSteps: number;
  members: number;
  up: boolean;
}

// ============================================================
// Sports @ Bennett
// ============================================================
export type SportCategory = "Indoor" | "Outdoor" | "Court" | "Aquatic" | "Track";

export interface Sport {
  id: string;
  name: string;
  icon: string;        // emoji
  category: SportCategory;
  accent: string;      // hex
  members: number;
}

export interface SportFacility {
  id: string;
  name: string;
  sport: string;
  location: string;
  capacity: number;
  current: number;
  openUntil: string;
  bookable: boolean;
}

export interface Fixture {
  id: string;
  sport: string;
  home: string;
  away: string;
  homeScore: number | null;
  awayScore: number | null;
  status: "live" | "upcoming" | "final";
  when: string;
  venue: string;
}
