"use client";

import { Area, AreaChart, Bar, BarChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { GROWTH, BY_DEPARTMENT, WELLNESS_TREND, UTILIZATION, UTILIZATION_HOURS } from "@/lib/mock/admin";
import { formatTime } from "@/lib/utils";

const tip = {
  background: "rgba(16,16,18,0.95)",
  border: "1px solid rgba(255,255,255,0.1)",
  borderRadius: 12,
  fontSize: 12,
  color: "#f4f4f5",
};

export function GrowthChart() {
  return (
    <div className="h-56 w-full">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={GROWTH} margin={{ top: 8, right: 8, left: -10, bottom: 0 }}>
          <defs>
            <linearGradient id="grow" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#e11d33" stopOpacity={0.5} />
              <stop offset="100%" stopColor="#e11d33" stopOpacity={0} />
            </linearGradient>
          </defs>
          <XAxis dataKey="m" tick={{ fill: "#6b6b74", fontSize: 11 }} axisLine={false} tickLine={false} />
          <YAxis tick={{ fill: "#6b6b74", fontSize: 10 }} axisLine={false} tickLine={false} width={34} />
          <Tooltip contentStyle={tip} formatter={(v) => [`${Number(v).toLocaleString("en-IN")} students`, "Active"]} />
          <Area type="monotone" dataKey="users" stroke="#e11d33" strokeWidth={2.5} fill="url(#grow)" animationDuration={900} />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}

export function ParticipationChart() {
  return (
    <div className="h-56 w-full">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={BY_DEPARTMENT} margin={{ top: 8, right: 8, left: -10, bottom: 0 }}>
          <defs>
            <linearGradient id="part" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#ff6a3d" />
              <stop offset="100%" stopColor="#8f0f20" />
            </linearGradient>
          </defs>
          <XAxis dataKey="dept" tick={{ fill: "#6b6b74", fontSize: 11 }} axisLine={false} tickLine={false} />
          <YAxis tick={{ fill: "#6b6b74", fontSize: 10 }} axisLine={false} tickLine={false} width={34} />
          <Tooltip cursor={{ fill: "rgba(255,255,255,0.04)" }} contentStyle={tip} formatter={(v) => [`${v} students`, "Active"]} />
          <Bar dataKey="students" fill="url(#part)" radius={[8, 8, 0, 0]} animationDuration={900} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}

export function WellnessTrendChart() {
  return (
    <div className="h-48 w-full">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={WELLNESS_TREND} margin={{ top: 8, right: 8, left: -10, bottom: 0 }}>
          <defs>
            <linearGradient id="well" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#34d399" stopOpacity={0.5} />
              <stop offset="100%" stopColor="#34d399" stopOpacity={0} />
            </linearGradient>
          </defs>
          <XAxis dataKey="m" tick={{ fill: "#6b6b74", fontSize: 11 }} axisLine={false} tickLine={false} />
          <YAxis domain={[40, 100]} tick={{ fill: "#6b6b74", fontSize: 10 }} axisLine={false} tickLine={false} width={30} />
          <Tooltip contentStyle={tip} formatter={(v) => [`${v} / 100`, "Wellness"]} />
          <Area type="monotone" dataKey="score" stroke="#34d399" strokeWidth={2.5} fill="url(#well)" animationDuration={900} />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}

function heat(v: number) {
  const a = 0.08 + (v / 100) * 0.92;
  return `rgba(225,29,51,${a})`;
}

export function UtilizationHeatmap() {
  return (
    <div className="overflow-x-auto">
      <div className="min-w-[440px]">
        <div className="flex gap-1.5 pl-10">
          {UTILIZATION_HOURS.map((h) => (
            <div key={h} className="flex-1 text-center text-[9px] text-fg-faint">
              {formatTime(h).replace(":00 ", "").toLowerCase()}
            </div>
          ))}
        </div>
        <div className="mt-1.5 space-y-1.5">
          {UTILIZATION.map((row) => (
            <div key={row.day} className="flex items-center gap-1.5">
              <div className="w-8 text-[10px] text-fg-faint">{row.day}</div>
              {row.cells.map((v, i) => (
                <div
                  key={i}
                  className="group relative aspect-square flex-1 rounded-[5px]"
                  style={{ background: heat(v) }}
                  title={`${v}%`}
                >
                  <span className="pointer-events-none absolute inset-0 hidden place-items-center text-[9px] font-bold text-white group-hover:grid">
                    {v}
                  </span>
                </div>
              ))}
            </div>
          ))}
        </div>
        <div className="mt-3 flex items-center justify-end gap-1.5 text-[10px] text-fg-faint">
          Low
          {[10, 35, 60, 85, 100].map((v) => (
            <span key={v} className="h-3 w-3 rounded-[4px]" style={{ background: heat(v) }} />
          ))}
          Peak
        </div>
      </div>
    </div>
  );
}
