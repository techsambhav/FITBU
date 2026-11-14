import { Greeting } from "@/components/home/Greeting";
import { HeroScore } from "@/components/home/HeroScore";
import { StatTiles } from "@/components/home/StatTiles";
import { AIRecommendation } from "@/components/home/AIRecommendation";
import { GymCard } from "@/components/gym/GymCard";
import { TodayWorkout } from "@/components/home/TodayWorkout";
import { NutritionSummary } from "@/components/home/NutritionSummary";
import { QuickAccess } from "@/components/home/QuickAccess";
import { SectionHeader } from "@/components/ui/Bits";

export default function HomePage() {
  return (
    <div className="space-y-8">
      <Greeting />

      <div className="grid gap-4 lg:grid-cols-[1.4fr_1fr]">
        <HeroScore />
        <TodayWorkout />
      </div>

      <StatTiles />

      <QuickAccess />

      <AIRecommendation />

      <section>
        <SectionHeader title="Live Gym Occupancy" />
        <div className="grid gap-4 lg:grid-cols-2">
          <GymCard gymId="sports-complex" index={0} />
          <GymCard gymId="d6-hostel" index={1} />
        </div>
      </section>

      <NutritionSummary />
    </div>
  );
}
