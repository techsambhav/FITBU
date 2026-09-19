"use client";

import { Area, AreaChart, ResponsiveContainer, Tooltip, XAxis, YAxis, Legend } from "recharts";
import { getForecast } from "@/lib/mock/gyms";
import { formatTime } from "@/lib/utils";

export function PeakHoursChart() {
  const sc = getForecast("sports-complex");
  const d6 = getForecast("d6-hostel");
  const data = sc.hourly
    .filter((h) => h.hour >= 5 && h.hour <= 23)
    .map((h, i) => ({ hour: h.hour, sports: h.percent, d6: d6.hourly.filter((x) => x.hour >= 5 && x.hour <= 23)[i]?.percent ?? 0 }));

  return (
    <div className="h-64 w-full">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={data} margin={{ top: 8, right: 8, left: 0, bottom: 0 }}>
          <defs>
            <linearGradient id="sc" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#e11d33" stopOpacity={0.4} />
              <stop offset="100%" stopColor="#e11d33" stopOpacity={0} />
            </linearGradient>
            <linearGradient id="d6" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#38bdf8" stopOpacity={0.35} />
              <stop offset="100%" stopColor="#38bdf8" stopOpacity={0} />
            </linearGradient>
          </defs>
          <XAxis dataKey="hour" tickFormatter={(h) => formatTime(h).replace(":00 ", "").toLowerCase()} tick={{ fill: "#6b6b74", fontSize: 10 }} axisLine={false} tickLine={false} interval={2} />
          <YAxis domain={[0, 100]} ticks={[0, 50, 100]} tick={{ fill: "#6b6b74", fontSize: 10 }} axisLine={false} tickLine={false} width={36} tickFormatter={(v) => `${v}%`} />
          <Tooltip
            contentStyle={{ background: "rgba(16,16,18,0.95)", border: "1px solid rgba(255,255,255,0.1)", borderRadius: 12, fontSize: 12, color: "#f4f4f5" }}
            labelFormatter={(h) => formatTime(Number(h))}
          />
          <Legend wrapperStyle={{ fontSize: 12 }} />
          <Area type="monotone" name="Sports Complex" dataKey="sports" stroke="#e11d33" strokeWidth={2.5} fill="url(#sc)" />
          <Area type="monotone" name="D6 Hostel" dataKey="d6" stroke="#38bdf8" strokeWidth={2.5} fill="url(#d6)" />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}
