import { AIRecommendation } from "@/components/home/AIRecommendation";
import { GymDetail } from "@/components/gym/GymDetail";

export default function GymsPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-semibold tracking-tight">Live Gyms</h1>
        <p className="mt-1.5 text-sm text-fg-dim">
          Real-time occupancy and AI crowd forecasts for both campus gyms.
        </p>
      </div>

      <AIRecommendation />

      <div className="grid gap-5 xl:grid-cols-2">
        <GymDetail gymId="sports-complex" />
        <GymDetail gymId="d6-hostel" />
      </div>
    </div>
  );
}
