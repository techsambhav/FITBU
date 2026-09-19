"use client";

import { Bar, BarChart, Cell, ReferenceLine, ResponsiveContainer, Tooltip, XAxis } from "recharts";
import { PROTEIN_TREND, TODAY } from "@/lib/mock/data";

export function ProteinChart() {
  return (
    <div className="h-44 w-full">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={PROTEIN_TREND} margin={{ top: 6, right: 4, left: 4, bottom: 0 }}>
          <XAxis dataKey="day" tick={{ fill: "#6b6b74", fontSize: 11 }} axisLine={false} tickLine={false} />
          <Tooltip
            cursor={{ fill: "rgba(255,255,255,0.04)" }}
            contentStyle={{ background: "rgba(16,16,18,0.95)", border: "1px solid rgba(255,255,255,0.1)", borderRadius: 12, fontSize: 12, color: "#f4f4f5" }}
            formatter={(v) => [`${v}g protein`, ""]}
          />
          <ReferenceLine y={TODAY.proteinGoal} stroke="#e11d33" strokeDasharray="4 4" strokeOpacity={0.5} />
          <Bar dataKey="g" radius={[8, 8, 8, 8]} animationDuration={900}>
            {PROTEIN_TREND.map((d, i) => (
              <Cell key={i} fill={d.g >= TODAY.proteinGoal ? "#34d399" : "#e11d33"} fillOpacity={d.g >= TODAY.proteinGoal ? 0.9 : 0.55} />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
