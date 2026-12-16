
import SiteHeader from "@/components/layout/site-header";
import Hero from "@/features/hero/components/hero-section";
import Philosophy from "@/features/philosophy/Philosophy";
import Instructors from "@/features/instructors/Instructors";
import About from "@/features/about/About";
import Programs from "@/features/programs/Programs";
import ArticlesSection from "@/features/articles/ArticlesSection";
import GallerySection from "@/features/gallery/components/GallerySection";


export default function Home() {
  return (
    <main className="min-h-screen bg-white">
      <SiteHeader />
      <Hero />
      <Instructors />
      <About />
      <Programs />

      <Philosophy/>
      <ArticlesSection />
      <GallerySection />
    </main>
  );
}
