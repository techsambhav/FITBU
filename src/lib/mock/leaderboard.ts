import type { LeaderboardEntry, Reward } from "@/lib/types";

// ------------------------------------------------------------
// Points engine (same formula the Supabase side will use)
//   check-in  : +100 per valid day (>= 20 min)
//   streak    : +10 x current streak-day
//   workout   : +5 per exercise logged (cap +50)
// Monthly leaderboard = sum of daily points.
// ------------------------------------------------------------
export const POINTS = {
  checkIn: 100,
  perStreakDay: 10,
  perExercise: 5,
  exerciseCap: 50,
};

export function sessionPoints(streakDay: number, exercisesLogged: number) {
  return (
    POINTS.checkIn +
    streakDay * POINTS.perStreakDay +
    Math.min(exercisesLogged, 10) * POINTS.perExercise
  );
}

export const REWARDS: Reward[] = [
  { rankRange: "1st", title: "Champion of the Month", detail: "Photo on the FitBU wall + BU Sports hoodie + 2kg whey", icon: "👑" },
  { rankRange: "Top 3", title: "Podium Club", detail: "BU Sports t-shirt + 1kg whey protein", icon: "🥇" },
  { rankRange: "Top 10", title: "Elite Ten", detail: "FitBU shaker + protein bars combo", icon: "⚡" },
  { rankRange: "Top 50", title: "Grinder", detail: "Exclusive in-app badge + mess priority pass", icon: "🔥" },
];

// Ranked students (this month). "You" is Sambhav.
export const LEADERBOARD: LeaderboardEntry[] = [
  { rank: 1, id: "u1", name: "Aarav Mehta", initials: "AM", department: "CSE", hostel: "D3", points: 4820, streak: 29, hours: 41, sessions: 27, up: true },
  { rank: 2, id: "u2", name: "Ishita Rao", initials: "IR", department: "BBA", hostel: "D6", points: 4610, streak: 26, hours: 38, sessions: 26, up: true },
  { rank: 3, id: "u3", name: "Kabir Singh", initials: "KS", department: "ME", hostel: "D2", points: 4395, streak: 24, hours: 44, sessions: 25, up: false },
  { rank: 4, id: "u4", name: "Ananya Gupta", initials: "AG", department: "ECE", hostel: "D6", points: 4120, streak: 22, hours: 33, sessions: 24, up: true },
  { rank: 5, id: "u_sambhav", name: "Sambhav Jain", initials: "SJ", department: "CSE", hostel: "D4", points: 3980, streak: 12, hours: 31, sessions: 23, up: true, you: true },
  { rank: 6, id: "u6", name: "Rohan Verma", initials: "RV", department: "CSE", hostel: "D1", points: 3870, streak: 18, hours: 29, sessions: 22, up: false },
  { rank: 7, id: "u7", name: "Diya Sharma", initials: "DS", department: "Law", hostel: "D6", points: 3640, streak: 15, hours: 27, sessions: 21, up: true },
  { rank: 8, id: "u8", name: "Arjun Nair", initials: "AN", department: "ME", hostel: "D3", points: 3510, streak: 14, hours: 30, sessions: 20, up: false },
  { rank: 9, id: "u9", name: "Myra Kapoor", initials: "MK", department: "BBA", hostel: "D6", points: 3380, streak: 13, hours: 24, sessions: 19, up: true },
  { rank: 10, id: "u10", name: "Veer Chauhan", initials: "VC", department: "ECE", hostel: "D2", points: 3240, streak: 11, hours: 26, sessions: 18, up: false },
  { rank: 11, id: "u11", name: "Saanvi Iyer", initials: "SI", department: "CSE", hostel: "D6", points: 3090, streak: 10, hours: 22, sessions: 17, up: false },
  { rank: 12, id: "u12", name: "Dev Patel", initials: "DP", department: "ME", hostel: "D1", points: 2950, streak: 9, hours: 25, sessions: 17, up: true },
];

export const YOU = LEADERBOARD.find((e) => e.you)!;
export const TOTAL_STUDENTS = 1284;
