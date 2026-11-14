import {
  Home,
  MapPin,
  Dumbbell,
  Utensils,
  BarChart3,
  User,
  Trophy,
  Volleyball,
  Footprints,
  type LucideIcon,
} from "lucide-react";

export interface NavItem {
  href: string;
  label: string;
  icon: LucideIcon;
}

export const NAV: NavItem[] = [
  { href: "/app", label: "Home", icon: Home },
  { href: "/app/gyms", label: "Gyms", icon: MapPin },
  { href: "/app/leaderboard", label: "Leaderboard", icon: Trophy },
  { href: "/app/sports", label: "Sports", icon: Volleyball },
  { href: "/app/steps", label: "Steps", icon: Footprints },
  { href: "/app/workout", label: "Workout", icon: Dumbbell },
  { href: "/app/nutrition", label: "Nutrition", icon: Utensils },
  { href: "/app/analytics", label: "Analytics", icon: BarChart3 },
  { href: "/app/profile", label: "Profile", icon: User },
];

/** Items shown in the mobile bottom bar (scan sits in the middle separately). */
export const MOBILE_NAV: NavItem[] = [
  { href: "/app", label: "Home", icon: Home },
  { href: "/app/gyms", label: "Gyms", icon: MapPin },
  { href: "/app/leaderboard", label: "Ranks", icon: Trophy },
  { href: "/app/sports", label: "Sports", icon: Volleyball },
];
