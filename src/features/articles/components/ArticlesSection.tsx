"use client";

import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

import { articles } from "../data/articles";
import type { ArticleCategory } from "../types/article";

import ArticleCard from "./ArticleCard";
import ArticleFilters from "./ArticleFilters";

const PAGE_SIZE = 6;

export default function ArticlesSection() {
  const [category, setCategory] =
    useState<ArticleCategory | "all">("all");

  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);

  const filteredArticles = articles.filter((article) => {
    const matchesCategory =
      category === "all" || article.category === category;

    const matchesSearch = `${article.title} ${article.description}`
      .toLowerCase()
      .includes(search.trim().toLowerCase());

    return !article.featured && matchesCategory && matchesSearch;
  });

  const totalPages = Math.ceil(
    filteredArticles.length / PAGE_SIZE
  );

  const visibleArticles = filteredArticles.slice(
    (page - 1) * PAGE_SIZE,
    page * PAGE_SIZE
  );

  return (
    <section dir="rtl">
      <div className="mb-6 flex items-center gap-3">
        <span className="h-7 w-1 rounded-full bg-text-gold" />

        <h2 className="text-2xl font-bold text-white">
          آخرین مقالات
        </h2>
      </div>

      <ArticleFilters
        category={category}
        search={search}
        onCategoryChange={(value) => {
          setCategory(value);
          setPage(1);
        }}
        onSearchChange={(value) => {
          setSearch(value);
          setPage(1);
        }}
      />

      {visibleArticles.length > 0 ? (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {visibleArticles.map((article) => (
            <ArticleCard
              key={article.id}
              article={article}
            />
          ))}
        </div>
      ) : (
        <div className="rounded-[10px] border border-white/10 bg-dark-surface py-12 text-center text-gray-400">
          مقاله‌ای با این مشخصات پیدا نشد.
        </div>
      )}

      {totalPages > 1 && (
        <nav
          aria-label="صفحه‌بندی مقالات"
          className="mt-10 flex items-center justify-center gap-2"
        >
          <button
            type="button"
            aria-label="صفحه قبل"
            disabled={page === 1}
            onClick={() => setPage((current) => current - 1)}
            className="rounded-[10px] border border-white/10 p-2 text-white disabled:opacity-30"
          >
            <ChevronRight size={20} />
          </button>

          {Array.from(
            { length: totalPages },
            (_, index) => index + 1
          ).map((number) => (
            <button
              key={number}
              type="button"
              aria-current={page === number ? "page" : undefined}
              onClick={() => setPage(number)}
              className={`h-10 w-10 rounded-[10px] ${
                page === number
                  ? "bg-text-gold text-black"
                  : "border border-white/10 text-white"
              }`}
            >
              {number}
            </button>
          ))}

          <button
            type="button"
            aria-label="صفحه بعد"
            disabled={page === totalPages}
            onClick={() => setPage((current) => current + 1)}
            className="rounded-[10px] border border-white/10 p-2 text-white disabled:opacity-30"
          >
            <ChevronLeft size={20} />
          </button>
        </nav>
      )}
    </section>
  );
}