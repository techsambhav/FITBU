"use client";

import { Area, AreaChart, ReferenceLine, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { WEIGHT_TREND } from "@/lib/mock/data";
import { USER } from "@/lib/mock/data";

export function WeightChart() {
  return (
    <div className="h-52 w-full">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={WEIGHT_TREND} margin={{ top: 6, right: 8, left: 0, bottom: 0 }}>
          <defs>
            <linearGradient id="wt" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#ff6a3d" stopOpacity={0.5} />
              <stop offset="100%" stopColor="#ff6a3d" stopOpacity={0} />
            </linearGradient>
          </defs>
          <XAxis dataKey="week" tick={{ fill: "#6b6b74", fontSize: 11 }} axisLine={false} tickLine={false} />
          <YAxis
            domain={[USER.targetWeightKg - 1, 78]}
            ticks={[70, 74, 78]}
            tick={{ fill: "#6b6b74", fontSize: 10 }}
            axisLine={false}
            tickLine={false}
            width={30}
          />
          <Tooltip
            cursor={{ stroke: "rgba(255,255,255,0.15)" }}
            contentStyle={{ background: "rgba(16,16,18,0.95)", border: "1px solid rgba(255,255,255,0.1)", borderRadius: 12, fontSize: 12, color: "#f4f4f5" }}
            formatter={(v) => [`${v} kg`, "Weight"]}
          />
          <ReferenceLine y={USER.targetWeightKg} stroke="#34d399" strokeDasharray="4 4" label={{ value: "target", fill: "#34d399", fontSize: 10, position: "insideTopRight" }} />
          <Area type="monotone" dataKey="weight" stroke="#ff6a3d" strokeWidth={2.5} fill="url(#wt)" animationDuration={900} />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}
