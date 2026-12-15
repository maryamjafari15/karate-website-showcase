
import SiteHeader from "@/components/layout/site-header";
import Hero from "@/features/hero/components/hero-section";

export default function Home() {
  return (
    <main className="min-h-screen bg-white">
      <SiteHeader />
      <Hero />
    </main>
  );
}
