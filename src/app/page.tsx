
import Hero from "@/features/home/hero/components/hero-section";
import Philosophy from "@/features/home/philosophy/Philosophy";
import Instructors from "@/features/home/instructors/Instructors";
import About from "@/features/home/about/About";
import Programs from "@/features/home/programs/Programs";
import ArticlesSection from "@/features/home/articles/ArticlesSection";
import GallerySection from "@/features/home/gallery/components/GallerySection";


export default function Home() {
  return (
    <main className="min-h-screen bg-background text-foreground">
      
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
