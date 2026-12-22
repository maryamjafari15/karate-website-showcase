import CoachesHero from "@/features/coaches/components/CoachesHero";
import HeadCoach from "@/features/coaches/components/HeadCoach";
import CoachesGrid from "@/features/coaches/components/CoachesGrid";
import Achievements from "@/features/coaches/components/Achievements";

export default function Coaches() {
  return (
    <main>
      <CoachesHero />
      <HeadCoach />
      <CoachesGrid />
      <Achievements />
    </main>
  );
}