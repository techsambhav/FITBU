import type {
  AppNotification,
  DailyStats,
  MessMeal,
  UserProfile,
  WorkoutPlan,
  WorkoutSession,
} from "@/lib/types";
import { clamp } from "@/lib/utils";

// ------------------------------------------------------------
// User
// ------------------------------------------------------------
export const USER: UserProfile = {
  id: "u_sambhav",
  name: "Sambhav Jain",
  email: "sambhav@bennett.edu.in",
  department: "CSE · SoET",
  year: "3rd Year",
  heightCm: 178,
  weightKg: 74.2,
  targetWeightKg: 70,
  goal: "Fat Loss",
  streak: 12,
  totalVisits: 168,
  avatarInitials: "SJ",
};

export function bmi(weightKg: number, heightCm: number) {
  const m = heightCm / 100;
  return +(weightKg / (m * m)).toFixed(1);
}

export function bmiLabel(value: number) {
  if (value < 18.5) return "Underweight";
  if (value < 25) return "Healthy";
  if (value < 30) return "Overweight";
  return "Obese";
}

// ------------------------------------------------------------
// Daily stats (today)
// ------------------------------------------------------------
export const TODAY: DailyStats = {
  date: new Date().toISOString().slice(0, 10),
  proteinGoal: 150,
  protein: 96,
  calorieGoal: 2400,
  calories: 1680,
  carbs: 182,
  fat: 54,
  waterGoal: 10,
  water: 6,
  steps: 7480,
  stepsGoal: 10000,
  sleepHours: 7.2,
  fitnessScore: 0, // filled by computeFitnessScore
};

// ------------------------------------------------------------
// Fitness score — one 0–100 number from everything
// ------------------------------------------------------------
export function computeFitnessScore(
  s: DailyStats,
  streak: number,
  workedOut: boolean,
): number {
  const protein = clamp(s.protein / s.proteinGoal, 0, 1) * 22;
  const water = clamp(s.water / s.waterGoal, 0, 1) * 12;
  const steps = clamp(s.steps / s.stepsGoal, 0, 1) * 16;
  const sleep = clamp(s.sleepHours / 8, 0, 1) * 14;
  const gym = workedOut ? 20 : 0;
  const consistency = clamp(streak / 21, 0, 1) * 16;
  return Math.round(protein + water + steps + sleep + gym + consistency);
}

TODAY.fitnessScore = computeFitnessScore(TODAY, USER.streak, true);

// ------------------------------------------------------------
// Workout plans
// ------------------------------------------------------------
export const WORKOUT_PLANS: WorkoutPlan[] = [
  {
    id: "push",
    name: "Push Day",
    focus: "Chest · Shoulders · Triceps",
    accent: "#e11d33",
    estMinutes: 62,
    exercises: [
      { id: "e1", name: "Barbell Bench Press", muscle: "Chest", sets: 4, reps: 8, weightKg: 60, restSec: 120, pr: 72.5 },
      { id: "e2", name: "Incline Dumbbell Press", muscle: "Upper Chest", sets: 3, reps: 10, weightKg: 24, restSec: 90 },
      { id: "e3", name: "Overhead Press", muscle: "Shoulders", sets: 4, reps: 8, weightKg: 40, restSec: 120, pr: 47.5 },
      { id: "e4", name: "Cable Fly", muscle: "Chest", sets: 3, reps: 14, weightKg: 15, restSec: 60 },
      { id: "e5", name: "Triceps Rope Pushdown", muscle: "Triceps", sets: 3, reps: 15, weightKg: 25, restSec: 60 },
    ],
  },
  {
    id: "pull",
    name: "Pull Day",
    focus: "Back · Biceps · Rear Delts",
    accent: "#ff6a3d",
    estMinutes: 58,
    exercises: [
      { id: "e6", name: "Deadlift", muscle: "Back", sets: 4, reps: 5, weightKg: 110, restSec: 180, pr: 140 },
      { id: "e7", name: "Pull Ups", muscle: "Lats", sets: 4, reps: 8, weightKg: 0, restSec: 90 },
      { id: "e8", name: "Barbell Row", muscle: "Back", sets: 3, reps: 10, weightKg: 60, restSec: 90 },
      { id: "e9", name: "Face Pull", muscle: "Rear Delts", sets: 3, reps: 16, weightKg: 20, restSec: 60 },
      { id: "e10", name: "Barbell Curl", muscle: "Biceps", sets: 3, reps: 12, weightKg: 30, restSec: 60 },
    ],
  },
  {
    id: "legs",
    name: "Leg Day",
    focus: "Quads · Hamstrings · Calves",
    accent: "#f59e0b",
    estMinutes: 66,
    exercises: [
      { id: "e11", name: "Back Squat", muscle: "Quads", sets: 4, reps: 6, weightKg: 90, restSec: 180, pr: 120 },
      { id: "e12", name: "Romanian Deadlift", muscle: "Hamstrings", sets: 3, reps: 10, weightKg: 70, restSec: 120 },
      { id: "e13", name: "Leg Press", muscle: "Quads", sets: 3, reps: 12, weightKg: 160, restSec: 90 },
      { id: "e14", name: "Seated Calf Raise", muscle: "Calves", sets: 4, reps: 18, weightKg: 40, restSec: 45 },
    ],
  },
];

// ------------------------------------------------------------
// Workout history (recent)
// ------------------------------------------------------------
export const WORKOUT_HISTORY: WorkoutSession[] = [
  { id: "w1", gymId: "sports-complex", date: "Today", durationSec: 3720, volumeKg: 8420, planName: "Push Day" },
  { id: "w2", gymId: "sports-complex", date: "Yesterday", durationSec: 3480, volumeKg: 11250, planName: "Pull Day" },
  { id: "w3", gymId: "d6-hostel", date: "2 days ago", durationSec: 3960, volumeKg: 13100, planName: "Leg Day" },
  { id: "w4", gymId: "sports-complex", date: "3 days ago", durationSec: 3300, volumeKg: 7980, planName: "Push Day" },
];

// ------------------------------------------------------------
// Mess menu (today)
// ------------------------------------------------------------
export const MESS_MENU: MessMeal[] = [
  {
    meal: "Breakfast",
    time: "7:30 – 9:30 AM",
    items: [
      { name: "Masala Oats", protein: 8, calories: 220, veg: true },
      { name: "Boiled Eggs (2)", protein: 12, calories: 140, veg: false },
      { name: "Paneer Paratha", protein: 11, calories: 320, veg: true },
      { name: "Banana", protein: 1, calories: 105, veg: true },
      { name: "Milk (1 glass)", protein: 8, calories: 150, veg: true },
    ],
  },
  {
    meal: "Lunch",
    time: "12:30 – 2:30 PM",
    items: [
      { name: "Rajma", protein: 15, calories: 280, veg: true },
      { name: "Grilled Chicken", protein: 32, calories: 240, veg: false },
      { name: "Jeera Rice", protein: 6, calories: 300, veg: true },
      { name: "Roti (2)", protein: 6, calories: 180, veg: true },
      { name: "Curd", protein: 6, calories: 90, veg: true },
      { name: "Salad", protein: 2, calories: 40, veg: true },
    ],
  },
  {
    meal: "Snacks",
    time: "5:00 – 6:00 PM",
    items: [
      { name: "Sprouts Chaat", protein: 9, calories: 160, veg: true },
      { name: "Masala Chai", protein: 3, calories: 90, veg: true },
    ],
  },
  {
    meal: "Dinner",
    time: "8:00 – 10:00 PM",
    items: [
      { name: "Soya Chaap", protein: 18, calories: 260, veg: true },
      { name: "Fish Curry", protein: 28, calories: 230, veg: false },
      { name: "Dal Tadka", protein: 12, calories: 200, veg: true },
      { name: "Steamed Rice", protein: 5, calories: 260, veg: true },
      { name: "Mixed Veg", protein: 4, calories: 120, veg: true },
    ],
  },
];

// ------------------------------------------------------------
// Notifications (Zomato-style copy)
// ------------------------------------------------------------
export const NOTIFICATIONS: AppNotification[] = [
  {
    id: "n1",
    icon: "🏋️",
    title: "Sports Complex is almost empty",
    body: "Only 14 students inside. Perfect time — go now before everyone arrives.",
    time: "2 min ago",
    tone: "crowd",
    unread: true,
  },
  {
    id: "n2",
    icon: "🔥",
    title: "Your streak is at risk",
    body: "Don't let yesterday beat today. One session keeps your 12-day streak alive.",
    time: "1 hr ago",
    tone: "streak",
    unread: true,
  },
  {
    id: "n3",
    icon: "🥩",
    title: "Today's protein: 96g",
    body: "54g to go before your muscles forgive you. Dinner has fish curry — 28g right there.",
    time: "3 hr ago",
    tone: "nutrition",
    unread: false,
  },
  {
    id: "n4",
    icon: "📉",
    title: "D6 occupancy dropped below 20%",
    body: "Run. It rarely stays this quiet after 6 PM.",
    time: "5 hr ago",
    tone: "crowd",
    unread: false,
  },
  {
    id: "n5",
    icon: "💧",
    title: "Hydration check",
    body: "6 of 10 glasses today. Four more before you sleep.",
    time: "6 hr ago",
    tone: "nutrition",
    unread: false,
  },
];

// ------------------------------------------------------------
// Analytics series
// ------------------------------------------------------------
export const WEEKLY_WORKOUTS = [
  { day: "Mon", minutes: 58, volume: 8.2 },
  { day: "Tue", minutes: 62, volume: 11.3 },
  { day: "Wed", minutes: 0, volume: 0 },
  { day: "Thu", minutes: 66, volume: 13.1 },
  { day: "Fri", minutes: 55, volume: 8.0 },
  { day: "Sat", minutes: 48, volume: 6.4 },
  { day: "Sun", minutes: 62, volume: 8.4 },
];

export const WEIGHT_TREND = [
  { week: "W1", weight: 77.4 },
  { week: "W2", weight: 76.8 },
  { week: "W3", weight: 76.1 },
  { week: "W4", weight: 75.6 },
  { week: "W5", weight: 75.0 },
  { week: "W6", weight: 74.6 },
  { week: "W7", weight: 74.2 },
];

export const PROTEIN_TREND = [
  { day: "Mon", g: 138 },
  { day: "Tue", g: 152 },
  { day: "Wed", g: 110 },
  { day: "Thu", g: 164 },
  { day: "Fri", g: 141 },
  { day: "Sat", g: 128 },
  { day: "Sun", g: 96 },
];

// 7 weeks x 7 days workout intensity heatmap (0-4)
export const HEATMAP: number[][] = [
  [2, 3, 0, 4, 2, 1, 3],
  [3, 4, 1, 3, 2, 0, 2],
  [1, 3, 2, 4, 3, 2, 3],
  [4, 2, 0, 3, 4, 1, 2],
  [2, 4, 3, 4, 2, 3, 1],
  [3, 3, 2, 4, 3, 2, 4],
  [2, 4, 1, 3, 2, 1, 3],
];
