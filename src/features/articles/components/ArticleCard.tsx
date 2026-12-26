import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, CalendarDays, Clock } from "lucide-react";

import type { Article } from "../types/article";

interface ArticleCardProps {
  article: Article;
}

export default function ArticleCard({
  article,
}: ArticleCardProps) {
  return (
    <article
      dir="rtl"
      className="group flex h-full flex-col overflow-hidden rounded-[10px] border border-white/10 bg-dark-surface transition-colors duration-300 hover:border-text-gold"
    >
      <Link
        href={`/articles/${article.slug}`}
        className="relative block aspect-[16/10] overflow-hidden"
      >
        <Image
          src={article.image}
          alt={article.title}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />

        <span className="absolute right-4 top-4 rounded-[10px] bg-black/75 px-3 py-1.5 text-xs text-text-gold">
          {article.category}
        </span>
      </Link>

      <div className="flex flex-1 flex-col p-5">
        <div className="flex flex-wrap items-center gap-4 text-xs text-gray-400">
          <span className="flex items-center gap-1.5">
            <CalendarDays size={15} />
            {article.date}
          </span>

          <span className="flex items-center gap-1.5">
            <Clock size={15} />
            {article.readingTime} دقیقه
          </span>
        </div>

        <h3 className="mt-4 text-xl font-bold leading-relaxed text-white transition-colors group-hover:text-text-gold">
          <Link href={`/articles/${article.slug}`}>
            {article.title}
          </Link>
        </h3>

        <p className="mt-3 flex-1 text-sm leading-7 text-gray-400">
          {article.description}
        </p>

        <Link
          href={`/articles/${article.slug}`}
          className="mt-5 flex items-center gap-2 border-t border-white/10 pt-4 text-sm text-text-gold"
        >
          ادامه مطلب
          <ArrowLeft
            size={16}
            className="transition-transform group-hover:-translate-x-1"
          />
        </Link>
      </div>
    </article>
  );
}