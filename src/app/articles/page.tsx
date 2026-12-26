import ArticlesHero from "@/features/articles/components/ArticlesHero";
import FeaturedArticle from "@/features/articles/components/FeaturedArticle";
import ArticlesSection from "@/features/articles/components/ArticlesSection";

import { articles } from "@/features/articles/data/articles";

export default function ArticlesPage() {
  const featuredArticle = articles.find(
    (article) => article.featured
  );

  return (
    <main dir="rtl" className="bg-dark-background">
      <ArticlesHero />

      <div className="container mx-auto space-y-16 px-6 py-12 md:py-16">
        {featuredArticle && (
          <FeaturedArticle article={featuredArticle} />
        )}

        <ArticlesSection />
      </div>
    </main>
  );
}