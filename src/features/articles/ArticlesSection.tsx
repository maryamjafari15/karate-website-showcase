
import Link from "next/link";
import ArticleCarousel from "./components/ArticleCarousel";
import { ArrowLeft } from "lucide-react";

export default function ArticlesSection() {
  return (
    <section
      className="relative overflow-hidden bg-background py-24 md:py-32"
      dir="rtl"
    >
      {/* JAPANESE DECORATION */}

      <div className="pointer-events-none absolute -right-20 top-0 select-none text-[260px] leading-none text-text-gold/[0.035]">
        道
      </div>

      <div className="pointer-events-none absolute -left-20 bottom-0 select-none text-[220px] leading-none text-text-gold/[0.035]">
        円
      </div>

      <div className="relative z-10 mx-auto max-w-[1250px] px-5">

        {/* HEADER */}

        <div className="mb-14 text-center">

          <span className="mb-5 block text-[10px] font-semibold tracking-[5px] text-text-gold">
            THE KARATE JOURNAL
          </span>

          <h2 className="mb-5 text-3xl font-bold text-foreground md:text-5xl">
            دنیای کاراته
          </h2>

          <div className="mx-auto mb-5 flex items-center justify-center gap-3">
            <span className="h-px w-12 bg-gold-light/50" />

            <span className="text-sm text-text-gold">
              道
            </span>

            <span className="h-px w-12 bg-gold-light/50" />
          </div>

          <p className="mx-auto max-w-xl text-sm leading-8 text-text-secondary">
            از فلسفه و تاریخچه کاراته تا تکنیک‌های آموزشی و
            پرورش ذهن؛ دریچه‌ای برای عمیق‌تر شناختن این هنر رزمی.
          </p>

        </div>

        {/* ARTICLES CAROUSEL */}

        <ArticleCarousel />

        {/* ALL ARTICLES */}

        <div className="mt-14 text-center">
          <Link
            href="/articles"
            className="
              group inline-flex items-center gap-3
              border-b border-text-gold/50 pb-2
              text-xs tracking-wide text-text-gold
              transition-all hover:gap-5
            "
          >
            مشاهده تمام مقالات

            <span className="transition-transform group-hover:-translate-x-1">
              <ArrowLeft className="h-4 w-4" />
            </span>
          </Link>
        </div>

      </div>
    </section>
  );
}
