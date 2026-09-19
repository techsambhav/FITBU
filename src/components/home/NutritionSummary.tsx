"use client";

import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { Card } from "@/components/ui/Card";
import { ProgressRing } from "@/components/ui/ProgressRing";
import { SectionHeader } from "@/components/ui/Bits";
import { AnimatedNumber } from "@/components/ui/AnimatedNumber";
import { TODAY } from "@/lib/mock/data";

export function NutritionSummary() {
  const macros = [
    { label: "Protein", value: TODAY.protein, goal: TODAY.proteinGoal, unit: "g", color: "#e11d33" },
    { label: "Calories", value: TODAY.calories, goal: TODAY.calorieGoal, unit: "", color: "#ff6a3d" },
    { label: "Carbs", value: TODAY.carbs, goal: 240, unit: "g", color: "#f59e0b" },
    { label: "Fat", value: TODAY.fat, goal: 70, unit: "g", color: "#38bdf8" },
  ];
  return (
    <section>
      <SectionHeader
        title="Today's Nutrition"
        action={
          <Link href="/app/nutrition" className="flex items-center gap-1 text-xs text-fg-dim hover:text-fg">
            Full breakdown <ChevronRight className="h-3.5 w-3.5" />
          </Link>
        }
      />
      <Card className="p-5">
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
          {macros.map((m) => {
            const pct = Math.min(100, Math.round((m.value / m.goal) * 100));
            return (
              <div key={m.label} className="flex flex-col items-center gap-2">
                <ProgressRing percent={pct} size={104} stroke={9} color={m.color}>
                  <div className="text-center">
                    <div className="tabular text-lg font-semibold">
                      <AnimatedNumber value={m.value} />
                      <span className="text-xs text-fg-dim">{m.unit}</span>
                    </div>
                    <div className="text-[9px] uppercase tracking-widest text-fg-faint">/ {m.goal}{m.unit}</div>
                  </div>
                </ProgressRing>
                <span className="text-xs font-medium text-fg-dim">{m.label}</span>
              </div>
            );
          })}
        </div>
      </Card>
    </section>
  );
}
