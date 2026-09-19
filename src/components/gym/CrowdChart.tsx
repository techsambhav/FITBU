"use client";

import {
  Area,
  AreaChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
  ReferenceLine,
} from "recharts";
import { useForecast } from "@/lib/live";
import { useNow } from "@/lib/hooks";
import type { GymId } from "@/lib/types";
import { formatTime } from "@/lib/utils";

export function CrowdChart({ gymId, color = "#e11d33" }: { gymId: GymId; color?: string }) {
  const fc = useForecast(gymId);
  const now = useNow(60_000) ?? new Date();
  const nowHour = now.getHours() + now.getMinutes() / 60;

  const data = fc.hourly
    .filter((h) => h.hour >= 5 && h.hour <= 23)
    .map((h) => ({ hour: h.hour, label: formatTime(h.hour).replace(":00", ""), percent: h.percent }));

  return (
    <div className="h-52 w-full">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={data} margin={{ top: 8, right: 8, left: 0, bottom: 0 }}>
          <defs>
            <linearGradient id={`fill-${gymId}`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={color} stopOpacity={0.5} />
              <stop offset="100%" stopColor={color} stopOpacity={0} />
            </linearGradient>
          </defs>
          <XAxis
            dataKey="hour"
            tickFormatter={(h) => formatTime(h).replace(":00 ", "").toLowerCase()}
            tick={{ fill: "#6b6b74", fontSize: 10 }}
            axisLine={false}
            tickLine={false}
            interval={2}
          />
          <YAxis
            domain={[0, 100]}
            ticks={[0, 50, 100]}
            tick={{ fill: "#6b6b74", fontSize: 10 }}
            axisLine={false}
            tickLine={false}
            tickFormatter={(v) => `${v}%`}
            width={36}
          />
          <Tooltip
            cursor={{ stroke: "rgba(255,255,255,0.15)" }}
            contentStyle={{
              background: "rgba(16,16,18,0.95)",
              border: "1px solid rgba(255,255,255,0.1)",
              borderRadius: 14,
              fontSize: 12,
              color: "#f4f4f5",
            }}
            labelFormatter={(h) => formatTime(Number(h))}
            formatter={(v) => [`${v}% full`, "Crowd"]}
          />
          <ReferenceLine
            x={Math.round(nowHour)}
            stroke={color}
            strokeDasharray="4 4"
            label={{ value: "now", fill: color, fontSize: 10, position: "top" }}
          />
          <Area
            type="monotone"
            dataKey="percent"
            stroke={color}
            strokeWidth={2.5}
            fill={`url(#fill-${gymId})`}
            animationDuration={900}
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}
