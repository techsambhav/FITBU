"use client";

import { motion } from "framer-motion";
import { Beef, Droplet, Footprints, Weight } from "lucide-react";
import { AnimatedNumber } from "@/components/ui/AnimatedNumber";
import { Meter } from "@/components/ui/Bits";
import { TODAY, USER } from "@/lib/mock/data";

interface Tile {
  icon: React.ReactNode;
  label: string;
  value: React.ReactNode;
  sub: string;
  meter?: { value: number; max: number; color: string };
  color: string;
}

export function StatTiles() {
  const tiles: Tile[] = [
    {
      icon: <Weight className="h-[18px] w-[18px]" />,
      label: "Weight",
      value: <><AnimatedNumber value={USER.weightKg} decimals={1} /> kg</>,
      sub: `Target ${USER.targetWeightKg} kg`,
      color: "#ff6a3d",
      meter: { value: 77.4 - USER.weightKg, max: 77.4 - USER.targetWeightKg, color: "#ff6a3d" },
    },
    {
      icon: <Beef className="h-[18px] w-[18px]" />,
      label: "Protein",
      value: <><AnimatedNumber value={TODAY.protein} />g</>,
      sub: `${TODAY.proteinGoal - TODAY.protein}g to goal`,
      color: "#e11d33",
      meter: { value: TODAY.protein, max: TODAY.proteinGoal, color: "#e11d33" },
    },
    {
      icon: <Droplet className="h-[18px] w-[18px]" />,
      label: "Water",
      value: <><AnimatedNumber value={TODAY.water} /> / {TODAY.waterGoal}</>,
      sub: "glasses today",
      color: "#38bdf8",
      meter: { value: TODAY.water, max: TODAY.waterGoal, color: "#38bdf8" },
    },
    {
      icon: <Footprints className="h-[18px] w-[18px]" />,
      label: "Steps",
      value: <AnimatedNumber value={TODAY.steps} />,
      sub: `Goal ${TODAY.stepsGoal.toLocaleString("en-IN")}`,
      color: "#34d399",
      meter: { value: TODAY.steps, max: TODAY.stepsGoal, color: "#34d399" },
    },
  ];

  return (
    <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
      {tiles.map((t, i) => (
        <motion.div
          key={t.label}
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ type: "spring", stiffness: 140, damping: 18, delay: i * 0.06 }}
          className="glass edge-light rounded-[24px] p-4"
        >
          <div className="flex items-center justify-between">
            <span
              className="grid h-9 w-9 place-items-center rounded-xl"
              style={{ background: `${t.color}1a`, color: t.color }}
            >
              {t.icon}
            </span>
            <span className="text-[10px] uppercase tracking-widest text-fg-faint">{t.label}</span>
          </div>
          <div className="mt-3 text-2xl font-semibold">{t.value}</div>
          <div className="mt-0.5 text-xs text-fg-dim">{t.sub}</div>
          {t.meter && <Meter className="mt-3" value={t.meter.value} max={t.meter.max} color={t.meter.color} height={6} />}
        </motion.div>
      ))}
    </div>
  );
}
