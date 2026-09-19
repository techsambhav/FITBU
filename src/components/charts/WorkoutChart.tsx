"use client";

import { Bar, BarChart, ResponsiveContainer, Tooltip, XAxis } from "recharts";
import { WEEKLY_WORKOUTS } from "@/lib/mock/data";

export function WorkoutChart() {
  return (
    <div className="h-52 w-full">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={WEEKLY_WORKOUTS} margin={{ top: 6, right: 4, left: 4, bottom: 0 }}>
          <defs>
            <linearGradient id="wk" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#ff4d5e" />
              <stop offset="100%" stopColor="#8f0f20" />
            </linearGradient>
          </defs>
          <XAxis dataKey="day" tick={{ fill: "#6b6b74", fontSize: 11 }} axisLine={false} tickLine={false} />
          <Tooltip
            cursor={{ fill: "rgba(255,255,255,0.04)" }}
            contentStyle={{ background: "rgba(16,16,18,0.95)", border: "1px solid rgba(255,255,255,0.1)", borderRadius: 12, fontSize: 12, color: "#f4f4f5" }}
            formatter={(v) => [`${v} min`, "Trained"]}
          />
          <Bar dataKey="minutes" fill="url(#wk)" radius={[8, 8, 8, 8]} animationDuration={900} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
