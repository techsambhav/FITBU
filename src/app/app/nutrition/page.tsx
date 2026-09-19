"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Droplet, Plus, Flame, Beef, Check, Leaf, Egg } from "lucide-react";
import { Card } from "@/components/ui/Card";
import { ProgressRing } from "@/components/ui/ProgressRing";
import { SectionHeader, Meter } from "@/components/ui/Bits";
import { AnimatedNumber } from "@/components/ui/AnimatedNumber";
import { ProteinChart } from "@/components/charts/ProteinChart";
import { TODAY, MESS_MENU } from "@/lib/mock/data";

export default function NutritionPage() {
  const [water, setWater] = useState(TODAY.water);
  const [logged, setLogged] = useState<Record<string, boolean>>({});
  const [extra, setExtra] = useState({ protein: 0, calories: 0 });

  const protein = TODAY.protein + extra.protein;
  const calories = TODAY.calories + extra.calories;

  function toggle(id: string, p: number, c: number) {
    setLogged((prev) => {
      const on = !prev[id];
      setExtra((e) => ({
        protein: e.protein + (on ? p : -p),
        calories: e.calories + (on ? c : -c),
      }));
      return { ...prev, [id]: on };
    });
  }

  const macros = [
    { label: "Protein", value: protein, goal: TODAY.proteinGoal, unit: "g", color: "#e11d33" },
    { label: "Calories", value: calories, goal: TODAY.calorieGoal, unit: "", color: "#ff6a3d" },
    { label: "Carbs", value: TODAY.carbs, goal: 240, unit: "g", color: "#f59e0b" },
    { label: "Fat", value: TODAY.fat, goal: 70, unit: "g", color: "#38bdf8" },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-semibold tracking-tight">Nutrition</h1>
        <p className="mt-1.5 text-sm text-fg-dim">Track macros, water, and log straight from today&apos;s mess menu.</p>
      </div>

      {/* macros */}
      <Card className="p-6">
        <div className="grid grid-cols-2 gap-6 sm:grid-cols-4">
          {macros.map((m) => {
            const pct = Math.min(100, Math.round((m.value / m.goal) * 100));
            return (
              <div key={m.label} className="flex flex-col items-center gap-2">
                <ProgressRing percent={pct} size={116} stroke={10} color={m.color}>
                  <div className="text-center">
                    <div className="tabular text-xl font-semibold">
                      <AnimatedNumber value={m.value} />
                      <span className="text-xs text-fg-dim">{m.unit}</span>
                    </div>
                    <div className="text-[9px] uppercase tracking-widest text-fg-faint">/ {m.goal}{m.unit}</div>
                  </div>
                </ProgressRing>
                <span className="text-sm font-medium text-fg-dim">{m.label}</span>
              </div>
            );
          })}
        </div>
        <div className="mt-6 grid grid-cols-2 gap-3">
          <Remaining label="Protein left" value={Math.max(0, TODAY.proteinGoal - protein)} unit="g" color="#e11d33" />
          <Remaining label="Calories left" value={Math.max(0, TODAY.calorieGoal - calories)} unit="" color="#ff6a3d" />
        </div>
      </Card>

      <div className="grid gap-5 lg:grid-cols-[1fr_1.2fr]">
        {/* water */}
        <Card className="p-5">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-lg font-semibold">Water intake</h2>
              <p className="text-sm text-fg-dim">Goal {TODAY.waterGoal} glasses</p>
            </div>
            <span className="grid h-11 w-11 place-items-center rounded-2xl bg-sky-400/15 text-sky-400">
              <Droplet className="h-5 w-5" />
            </span>
          </div>

          <div className="mt-5 flex items-end gap-2">
            <span className="tabular text-5xl font-bold text-gradient">{water}</span>
            <span className="mb-1.5 text-sm text-fg-dim">/ {TODAY.waterGoal} glasses</span>
          </div>
          <Meter className="mt-3" value={water} max={TODAY.waterGoal} color="#38bdf8" height={8} />

          <div className="mt-5 grid grid-cols-5 gap-2">
            {Array.from({ length: TODAY.waterGoal }).map((_, i) => {
              const filled = i < water;
              return (
                <motion.button
                  key={i}
                  whileTap={{ scale: 0.85 }}
                  onClick={() => setWater(i + 1 === water ? i : i + 1)}
                  className={`grid aspect-square place-items-center rounded-2xl border transition-colors ${
                    filled ? "border-sky-400/40 bg-sky-400/15 text-sky-400" : "border-line bg-white/[0.02] text-fg-faint"
                  }`}
                >
                  <Droplet className="h-5 w-5" fill={filled ? "currentColor" : "none"} />
                </motion.button>
              );
            })}
          </div>
          <button
            onClick={() => setWater((w) => Math.min(TODAY.waterGoal, w + 1))}
            className="mt-4 flex w-full items-center justify-center gap-2 rounded-2xl border border-line bg-white/[0.03] py-3 text-sm font-medium text-fg-dim transition-colors hover:text-fg"
          >
            <Plus className="h-4 w-4" /> Add a glass
          </button>
        </Card>

        {/* protein trend */}
        <Card className="p-5">
          <h2 className="text-lg font-semibold">Protein · last 7 days</h2>
          <p className="text-sm text-fg-dim">Avg 133g / day · goal {TODAY.proteinGoal}g</p>
          <div className="mt-4">
            <ProteinChart />
          </div>
        </Card>
      </div>

      {/* mess menu */}
      <section>
        <SectionHeader title="Today's Mess Menu" action={<span className="text-xs text-fg-faint">Tap to log what you ate</span>} />
        <div className="grid gap-4 md:grid-cols-2">
          {MESS_MENU.map((meal) => {
            const totalP = meal.items.reduce((n, i) => n + i.protein, 0);
            const totalC = meal.items.reduce((n, i) => n + i.calories, 0);
            return (
              <Card key={meal.meal} inView className="p-5">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="text-lg font-semibold">{meal.meal}</h3>
                    <p className="text-xs text-fg-faint">{meal.time}</p>
                  </div>
                  <div className="flex gap-3 text-right text-xs">
                    <span className="flex items-center gap-1 text-crimson-soft"><Beef className="h-3.5 w-3.5" />{totalP}g</span>
                    <span className="flex items-center gap-1 text-ember"><Flame className="h-3.5 w-3.5" />{totalC}</span>
                  </div>
                </div>
                <div className="mt-3 space-y-1.5">
                  {meal.items.map((item) => {
                    const id = `${meal.meal}-${item.name}`;
                    const on = logged[id];
                    return (
                      <button
                        key={id}
                        onClick={() => toggle(id, item.protein, item.calories)}
                        className={`flex w-full items-center gap-3 rounded-xl border px-3 py-2.5 text-left transition-colors ${
                          on ? "border-crimson/40 bg-crimson/[0.08]" : "border-line bg-white/[0.02] hover:bg-white/[0.04]"
                        }`}
                      >
                        <span className={`grid h-5 w-5 shrink-0 place-items-center rounded-md border ${on ? "border-crimson bg-crimson text-white" : "border-line-hi"}`}>
                          {on && <Check className="h-3.5 w-3.5" />}
                        </span>
                        <span className="flex-1 truncate text-sm">{item.name}</span>
                        {item.veg ? <Leaf className="h-3.5 w-3.5 text-good" /> : <Egg className="h-3.5 w-3.5 text-warn" />}
                        <span className="tabular text-xs text-fg-dim">{item.protein}g · {item.calories}</span>
                      </button>
                    );
                  })}
                </div>
              </Card>
            );
          })}
        </div>
      </section>
    </div>
  );
}

function Remaining({ label, value, unit, color }: { label: string; value: number; unit: string; color: string }) {
  return (
    <div className="rounded-2xl border border-line bg-white/[0.02] p-4">
      <div className="text-[11px] uppercase tracking-widest text-fg-faint">{label}</div>
      <div className="tabular mt-1 text-2xl font-bold" style={{ color }}>
        <AnimatedNumber value={value} />{unit}
      </div>
    </div>
  );
}
