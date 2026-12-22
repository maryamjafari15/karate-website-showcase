
import Image from "next/image";
import Link from "next/link";
import type { articles } from "../data/Articles";
import { ArrowLeft } from "lucide-react";

interface ArticleCardProps {
  article: typeof articles[number];
  isActive: boolean;
  onClick?: () => void;
}

export default function ArticleCard({
  article,
  isActive,
  onClick,
}: ArticleCardProps) {
  return (
    <article
      onClick={onClick}
      className={`
        group relative flex h-full flex-col overflow-hidden
        rounded-2xl border bg-surface
        transition-colors duration-300
        ${
          isActive
            ? "border-text-gold shadow-[0_15px_45px_rgba(74,58,32,0.12)]"
            : "border-[#e8dfd0] shadow-[0_8px_25px_rgba(74,58,32,0.06)]"
        }
      `}
    >
      {/* IMAGE */}
      <div
        className={`
          relative w-full overflow-hidden
          ${isActive ? "h-[230px]" : "h-[180px]"}
        `}
      >
        <Image
          src={article.image}
          alt={article.title}
          fill
          sizes="(max-width: 768px) 65vw, 33vw"
          className="object-cover transition-transform duration-700 group-hover:scale-105"
        />

        <div className="absolute inset-0 bg-gradient-to-t from-black/15 to-transparent" />

        {/* CATEGORY */}
        <span className="absolute right-4 top-4 rounded-full border border-white/40 bg-[#F4EBDD]/90 px-3 py-1 text-[10px] text-[#77633D] backdrop-blur-sm">
          {article.category}
        </span>

        {/* JAPANESE SEAL */}
        {isActive && (
          <span className="absolute left-4 top-4 flex h-8 w-8 items-center justify-center rounded-full bg-brand text-sm text-white">
            道
          </span>
        )}
      </div>

      {/* CONTENT */}
      <div
        className={`
          flex flex-1 flex-col p-5 text-right
          ${isActive ? "gap-3" : "gap-2"}
        `}
        dir="rtl"
      >
        {/* META */}
        <div className="flex items-center gap-2 text-[10px] text-text-gold">
          <span>{article.date}</span>
          <span className="h-1 w-1 rounded-full bg-text-gold" />
          <span>{article.readTime}</span>
        </div>

        {/* TITLE */}
        <h3
          className={`
            font-[family-name:var(--font-persian)]
            leading-8 text-foreground
            ${isActive ? "text-lg md:text-xl" : "text-sm md:text-base"}
          `}
        >
          {article.title}
        </h3>

        {/* EXCERPT */}
        <p
          className={`
            leading-7 text-text-secondary
            ${isActive ? "line-clamp-2 text-xs" : "line-clamp-2 text-[11px]"}
          `}
        >
          {article.excerpt}
        </p>

        {/* FOOTER */}
        <div className="mt-auto flex items-center justify-between border-t border-[#eae2d5] pt-3">
          <Link
            href={article.href}
            onClick={(event) => event.stopPropagation()}
            className="inline-flex items-center gap-2 text-xs text-text-gold transition-all hover:gap-3"
          >
            ادامه مطلب

            <ArrowLeft className="h-3 w-3" />
          </Link>

          <span className="text-[10px] tracking-widest text-[#c2b69f]">
            {String(article.id).padStart(2, "0")}
          </span>
        </div>
      </div>
    </article>
  );
}
