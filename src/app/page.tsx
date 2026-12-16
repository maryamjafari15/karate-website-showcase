
import SiteHeader from "@/components/layout/site-header";
import Hero from "@/features/hero/components/hero-section";
import Philosophy from "@/features/philosophy/Philosophy";
import Instructors from "@/features/instructors/Instructors";

export default function Home() {
  return (
    <main className="min-h-screen bg-white">
      <SiteHeader />
      <Hero />
      <Instructors />
      <Philosophy/>
    </main>
  );
}
