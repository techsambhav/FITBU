import type { StepDay, HostelSteps } from "@/lib/types";

export const STEPS_TODAY = {
  steps: 7480,
  goal: 10000,
  distanceKm: 5.4,
  calories: 312,
  floors: 11,
  activeMin: 48,
};

export const STEPS_WEEK: StepDay[] = [
  { day: "Mon", steps: 9120 },
  { day: "Tue", steps: 11340 },
  { day: "Wed", steps: 6780 },
  { day: "Thu", steps: 12650 },
  { day: "Fri", steps: 8420 },
  { day: "Sat", steps: 5230 },
  { day: "Sun", steps: 7480 },
];

// Inter-hostel step war (avg steps/student today)
export const HOSTEL_WAR: HostelSteps[] = [
  { hostel: "D3", avgSteps: 9840, members: 212, up: true },
  { hostel: "D6", avgSteps: 9510, members: 198, up: true },
  { hostel: "D4", avgSteps: 8720, members: 224, up: false }, // you
  { hostel: "D2", avgSteps: 8310, members: 186, up: true },
  { hostel: "D1", avgSteps: 7960, members: 203, up: false },
  { hostel: "D5", avgSteps: 7410, members: 175, up: false },
];

export const YOUR_HOSTEL = "D4";

// Collective campus distance today (km) — the big fun number
export const CAMPUS_KM_TODAY = 48210;
export const CAMPUS_STUDENTS_MOVING = 1043;
