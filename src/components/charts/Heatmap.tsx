"use client";

import { motion } from "framer-motion";
import { HEATMAP } from "@/lib/mock/data";

const DAYS = ["M", "T", "W", "T", "F", "S", "S"];

function shade(v: number) {
  if (v === 0) return "rgba(255,255,255,0.05)";
  const alpha = 0.2 + v * 0.2;
  return `rgba(225,29,51,${alpha})`;
}

export function Heatmap() {
  return (
    <div>
      <div className="flex gap-1.5">
        <div className="flex w-4 flex-col gap-1.5 pt-0" />
        {DAYS.map((d, i) => (
          <div key={i} className="flex-1 text-center text-[10px] text-fg-faint">{d}</div>
        ))}
      </div>
      <div className="mt-1.5 space-y-1.5">
        {HEATMAP.map((week, wi) => (
          <div key={wi} className="flex items-center gap-1.5">
            <div className="w-4 text-[9px] text-fg-faint">{wi === 0 ? "7w" : wi === HEATMAP.length - 1 ? "now" : ""}</div>
            {week.map((v, di) => (
              <motion.div
                key={di}
                initial={{ opacity: 0, scale: 0.6 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: (wi * 7 + di) * 0.008 }}
                className="aspect-square flex-1 rounded-[6px]"
                style={{ background: shade(v) }}
                title={`${v * 15} min`}
              />
            ))}
          </div>
        ))}
      </div>
      <div className="mt-3 flex items-center justify-end gap-1.5 text-[10px] text-fg-faint">
        Less
        {[0, 1, 2, 3, 4].map((v) => (
          <span key={v} className="h-3 w-3 rounded-[4px]" style={{ background: shade(v) }} />
        ))}
        More
      </div>
    </div>
  );
}
