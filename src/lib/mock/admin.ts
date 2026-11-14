// Institution analytics (what Bennett / the university sees & pays for)

export const INSTITUTION = {
  totalStudents: 6200,
  activeStudents: 1284,
  participationRate: 21, // % of campus active on FitBU
  avgSessionsPerStudent: 14, // this month
  facilityUtilization: 63, // % avg across gym capacity hours
  gymHoursThisMonth: 9840,
  wellnessScore: 72, // aggregate student-body fitness score
  retentionD30: 48, // %
};

// Monthly growth of active students
export const GROWTH = [
  { m: "Jun", users: 180 },
  { m: "Jul", users: 320 },
  { m: "Aug", users: 540 },
  { m: "Sep", users: 870 },
  { m: "Oct", users: 1090 },
  { m: "Nov", users: 1284 },
];

// Participation by department
export const BY_DEPARTMENT = [
  { dept: "SoET", students: 560 },
  { dept: "SoM", students: 280 },
  { dept: "SoL", students: 190 },
  { dept: "SoMC", students: 140 },
  { dept: "SoLA", students: 114 },
];

// Participation by hostel
export const BY_HOSTEL = [
  { hostel: "D3", pct: 34 },
  { hostel: "D6", pct: 31 },
  { hostel: "D4", pct: 28 },
  { hostel: "D2", pct: 24 },
  { hostel: "D1", pct: 22 },
  { hostel: "D5", pct: 19 },
];

// Facility utilization heatmap: rows = days (Mon..Sun), cols = hours 6..22 (step 2)
export const UTILIZATION_HOURS = [6, 8, 10, 12, 14, 16, 18, 20, 22];
export const UTILIZATION: { day: string; cells: number[] }[] = [
  { day: "Mon", cells: [40, 55, 30, 25, 28, 45, 85, 90, 50] },
  { day: "Tue", cells: [42, 58, 32, 24, 30, 48, 88, 92, 52] },
  { day: "Wed", cells: [38, 50, 28, 22, 26, 44, 80, 86, 48] },
  { day: "Thu", cells: [44, 60, 34, 26, 32, 50, 90, 94, 55] },
  { day: "Fri", cells: [40, 54, 30, 24, 28, 46, 78, 82, 44] },
  { day: "Sat", cells: [30, 42, 36, 30, 34, 40, 60, 64, 38] },
  { day: "Sun", cells: [34, 46, 40, 32, 30, 38, 66, 70, 40] },
];

// Student-body wellness trend (aggregate, anonymized)
export const WELLNESS_TREND = [
  { m: "Jul", score: 58 },
  { m: "Aug", score: 62 },
  { m: "Sep", score: 66 },
  { m: "Oct", score: 69 },
  { m: "Nov", score: 72 },
];

// Business / ROI model shown to the institution
export const ROI = {
  licenseValue: 300000, // ₹/year SaaS to the campus
  sponsorValue: 240000, // ₹/year sponsorship potential
  hardwareCost: 0, // uses existing face-recognition
  softwareCostMonthly: 3800, // ₹/month hosting etc.
  utilizationUplift: 18, // % increase in facility usage since launch
  injuriesFlagged: 7, // wellness/safety value
};

// Live face-recognition attendance feed (anonymized student IDs)
export const FACE_FEED = [
  { id: "BU22CSE145", gym: "Sports Complex", dir: "in", ago: "just now" },
  { id: "BU23ECE088", gym: "Sports Complex", dir: "in", ago: "1 min ago" },
  { id: "BU21MEC012", gym: "D6 Hostel", dir: "out", ago: "2 min ago" },
  { id: "BU24BBA203", gym: "Sports Complex", dir: "in", ago: "3 min ago" },
  { id: "BU22LAW077", gym: "D6 Hostel", dir: "in", ago: "4 min ago" },
  { id: "BU23CSE311", gym: "Sports Complex", dir: "out", ago: "5 min ago" },
];
