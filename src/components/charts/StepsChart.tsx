"use client";

import { Bar, BarChart, Cell, ReferenceLine, ResponsiveContainer, Tooltip, XAxis } from "recharts";
import { STEPS_WEEK, STEPS_TODAY } from "@/lib/mock/steps";

export function StepsChart() {
  return (
    <div className="h-52 w-full">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={STEPS_WEEK} margin={{ top: 6, right: 4, left: 4, bottom: 0 }}>
          <XAxis dataKey="day" tick={{ fill: "#6b6b74", fontSize: 11 }} axisLine={false} tickLine={false} />
          <Tooltip
            cursor={{ fill: "rgba(255,255,255,0.04)" }}
            contentStyle={{ background: "rgba(16,16,18,0.95)", border: "1px solid rgba(255,255,255,0.1)", borderRadius: 12, fontSize: 12, color: "#f4f4f5" }}
            formatter={(v) => [`${Number(v).toLocaleString("en-IN")} steps`, ""]}
          />
          <ReferenceLine y={STEPS_TODAY.goal} stroke="#34d399" strokeDasharray="4 4" strokeOpacity={0.5} />
          <Bar dataKey="steps" radius={[8, 8, 8, 8]} animationDuration={900}>
            {STEPS_WEEK.map((d, i) => (
              <Cell key={i} fill={d.steps >= STEPS_TODAY.goal ? "#34d399" : "#e11d33"} fillOpacity={d.steps >= STEPS_TODAY.goal ? 0.9 : 0.6} />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
