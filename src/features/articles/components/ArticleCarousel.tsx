
"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";

import ArticleCard from "./ArticleCard";
import { articles } from "../data/Articles";

export default function ArticleCarousel() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const total = articles.length;

  // GET ARTICLE BY POSITION
  const getArticle = (offset: number) => {
    const index = (activeIndex + offset + total) % total;
    return articles[index];
  };

  // NAVIGATION
  const nextSlide = () => {
    setActiveIndex((prev) => (prev + 1) % total);
  };

  const prevSlide = () => {
    setActiveIndex((prev) => (prev - 1 + total) % total);
  };

  // AUTOPLAY
  useEffect(() => {
    if (isPaused || total < 2) return;

    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % total);
    }, 5000);

    return () => clearInterval(interval);
  }, [isPaused, total]);

  // VISIBLE ARTICLES
  const visibleArticles = [
    { article: getArticle(-1), position: -1 },
    { article: getArticle(0), position: 0 },
    { article: getArticle(1), position: 1 },
  ];

  // EMPTY STATE
  if (total === 0) return null;

  return (
    <div
      className="relative mx-auto w-full max-w-[1100px] px-3 md:px-12"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      {/* CAROUSEL ARROWS */}

      <button
        type="button"
        onClick={prevSlide}
        aria-label="مقاله قبلی"
        className="absolute left-0 top-1/2 z-20 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-[#ded3c0] bg-[#FCF9F2] text-xl text-[#927b4b] shadow-md transition-all hover:bg-[#a38e56] hover:text-white"
      >
        ›
        
      </button>

      <button
        type="button"
        onClick={nextSlide}
        aria-label="مقاله بعدی"
        className="absolute right-0 top-1/2 z-20 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-[#ded3c0] bg-[#FCF9F2] text-xl text-[#927b4b] shadow-md transition-all hover:bg-[#a38e56] hover:text-white"
      >
        ‹
      </button>

      {/* CARDS */}

      <div
        className="grid grid-cols-[0.72fr_1fr_0.72fr] items-center gap-2 overflow-visible md:grid-cols-[0.9fr_1.15fr_0.9fr] md:gap-5"
        dir="ltr"
      >
        {visibleArticles.map(({ article, position }) => {
          const isActive = position === 0;

          return (
            <div
              key={article.id}
              className="flex items-center justify-center"
            >
              <motion.div
                className={`
                  w-full cursor-pointer
                  ${
                    isActive
                      ? "h-[430px] md:h-[490px]"
                      : "h-[360px] md:h-[420px]"
                  }
                `}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{
                  opacity: isActive ? 1 : 0.78,
                  scale: isActive ? 1 : 0.88,
                  y: isActive ? -8 : 8,
                }}
                transition={{
                  duration: 0.55,
                  ease: [0.22, 1, 0.36, 1],
                }}
                onClick={() => {
                  if (position === -1) prevSlide();
                  if (position === 1) nextSlide();
                }}
              >
                <ArticleCard
                  article={article}
                  isActive={isActive}
                />
              </motion.div>
            </div>
          );
        })}
      </div>

      {/* PAGINATION */}

      <div className="relative z-10 mt-12 flex items-center justify-center gap-3">
        {articles.map((article, index) => (
          <button
            key={article.id}
            type="button"
            onClick={() => setActiveIndex(index)}
            aria-label={`رفتن به مقاله ${index + 1}`}
            aria-current={activeIndex === index ? "true" : undefined}
            className={`
              h-2 rounded-full transition-all duration-500
              ${
                activeIndex === index
                  ? "w-7 bg-[#a38e56]"
                  : "w-2 bg-[#cfc3ae] hover:bg-[#a38e56]"
              }
            `}
          />
        ))}
      </div>
    </div>
  );
}
