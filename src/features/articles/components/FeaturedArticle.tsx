import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, Clock } from "lucide-react";

import type { Article } from "../types/article";

interface FeaturedArticleProps {
  article: Article;
}

export default function FeaturedArticle({
  article,
}: FeaturedArticleProps) {
  return (
    <section dir="rtl">
      <div className="mb-6 flex items-center gap-3">
        <span className="h-7 w-1 rounded-full bg-text-gold" />

        <h2 className="text-2xl font-bold text-white">
          مقاله ویژه
        </h2>
      </div>

      <article className="group grid overflow-hidden rounded-[10px] border border-white/10 bg-dark-surface md:grid-cols-2">
        <Link
          href={`/articles/${article.slug}`}
          className="relative min-h-[260px] overflow-hidden md:min-h-[360px]"
        >
          <Image
            src={article.image}
            alt={article.title}
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-cover transition-transform duration-500 group-hover:scale-105"
          />
        </Link>

        <div className="flex flex-col items-start justify-center p-6 md:p-10">
          <span className="rounded-[10px] border border-text-gold/30 bg-text-gold/10 px-4 py-1.5 text-sm text-text-gold">
            {article.category}
          </span>

          <h3 className="mt-5 text-2xl font-bold leading-relaxed text-white md:text-3xl">
            {article.title}
          </h3>

          <p className="mt-4 leading-8 text-gray-400">
            {article.description}
          </p>

          <div className="mt-5 flex items-center gap-2 text-sm text-gray-400">
            <Clock size={16} />
            <span>{article.readingTime} دقیقه مطالعه</span>
          </div>

          <Link
            href={`/articles/${article.slug}`}
            className="mt-7 inline-flex items-center gap-3 rounded-[10px] bg-text-gold px-6 py-3 font-medium text-black transition-opacity hover:opacity-85"
          >
            مطالعه مقاله
            <ArrowLeft size={18} />
          </Link>
        </div>
      </article>
    </section>
  );
}