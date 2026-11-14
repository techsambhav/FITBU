import type { Sport, SportFacility, Fixture } from "@/lib/types";

export const SPORTS: Sport[] = [
  { id: "football", name: "Football", icon: "⚽", category: "Outdoor", accent: "#34d399", members: 240 },
  { id: "cricket", name: "Cricket", icon: "🏏", category: "Outdoor", accent: "#38bdf8", members: 312 },
  { id: "basketball", name: "Basketball", icon: "🏀", category: "Court", accent: "#ff6a3d", members: 186 },
  { id: "badminton", name: "Badminton", icon: "🏸", category: "Indoor", accent: "#e11d33", members: 274 },
  { id: "tt", name: "Table Tennis", icon: "🏓", category: "Indoor", accent: "#a78bfa", members: 158 },
  { id: "tennis", name: "Lawn Tennis", icon: "🎾", category: "Court", accent: "#86efac", members: 96 },
  { id: "swimming", name: "Swimming", icon: "🏊", category: "Aquatic", accent: "#22d3ee", members: 142 },
  { id: "volleyball", name: "Volleyball", icon: "🏐", category: "Outdoor", accent: "#f59e0b", members: 88 },
  { id: "squash", name: "Squash", icon: "🎯", category: "Indoor", accent: "#fb7185", members: 54 },
  { id: "athletics", name: "Athletics", icon: "🏃", category: "Track", accent: "#fbbf24", members: 120 },
];

export const FACILITIES: SportFacility[] = [
  { id: "f1", name: "Basketball Court", sport: "Basketball", location: "Sports Complex · Court 1", capacity: 20, current: 8, openUntil: "10:00 PM", bookable: true },
  { id: "f2", name: "Badminton Courts (4)", sport: "Badminton", location: "Indoor Hall · K Block", capacity: 16, current: 11, openUntil: "11:00 PM", bookable: true },
  { id: "f3", name: "Table Tennis (6)", sport: "Table Tennis", location: "Recreation Room · D Block", capacity: 12, current: 4, openUntil: "11:00 PM", bookable: true },
  { id: "f4", name: "Swimming Pool", sport: "Swimming", location: "Aquatic Centre", capacity: 30, current: 9, openUntil: "8:00 PM", bookable: true },
  { id: "f5", name: "Football Ground", sport: "Football", location: "Main Ground", capacity: 40, current: 22, openUntil: "9:00 PM", bookable: false },
  { id: "f6", name: "Cricket Ground", sport: "Cricket", location: "Main Ground · Pitch 2", capacity: 30, current: 16, openUntil: "9:00 PM", bookable: true },
  { id: "f7", name: "Tennis Court", sport: "Lawn Tennis", location: "Sports Complex · Court 3", capacity: 8, current: 2, openUntil: "10:00 PM", bookable: true },
  { id: "f8", name: "Squash Court", sport: "Squash", location: "Indoor Hall · K Block", capacity: 4, current: 4, openUntil: "10:00 PM", bookable: true },
];

export const FIXTURES: Fixture[] = [
  { id: "fx1", sport: "Basketball", home: "D2 Hoopers", away: "D4 Ballers", homeScore: 48, awayScore: 42, status: "live", when: "Now · Q3", venue: "Court 1" },
  { id: "fx2", sport: "Football", home: "SoET FC", away: "SoM United", homeScore: 2, awayScore: 1, status: "live", when: "Now · 68'", venue: "Main Ground" },
  { id: "fx3", sport: "Cricket", home: "D1 Strikers", away: "D3 Titans", homeScore: null, awayScore: null, status: "upcoming", when: "Today · 5:30 PM", venue: "Pitch 2" },
  { id: "fx4", sport: "Badminton", home: "Ishita R.", away: "Myra K.", homeScore: null, awayScore: null, status: "upcoming", when: "Today · 7:00 PM", venue: "Court 2" },
  { id: "fx5", sport: "Table Tennis", home: "Kabir S.", away: "Arjun N.", homeScore: 3, awayScore: 1, status: "final", when: "Yesterday", venue: "TT Room" },
  { id: "fx6", sport: "Volleyball", home: "D6 Spikers", away: "D5 Smashers", homeScore: 2, awayScore: 0, status: "final", when: "2 days ago", venue: "Indoor Hall" },
];

// Pick-up games people are forming right now
export const PICKUP = [
  { id: "p1", sport: "Football", icon: "⚽", need: "5 more", when: "6:00 PM", venue: "Main Ground", host: "Rohan V." },
  { id: "p2", sport: "Basketball", icon: "🏀", need: "2 more", when: "7:30 PM", venue: "Court 1", host: "Dev P." },
  { id: "p3", sport: "Badminton", icon: "🏸", need: "1 partner", when: "9:00 PM", venue: "Court 3", host: "Diya S." },
];

export function facilityLevel(pct: number) {
  if (pct < 30) return { label: "Free", color: "#34d399" };
  if (pct < 70) return { label: "Filling", color: "#f59e0b" };
  if (pct < 100) return { label: "Busy", color: "#fb7185" };
  return { label: "Full", color: "#e11d33" };
}
