
"use client";

import { useState } from "react";
import Image from "next/image";

import GalleryFilters from "./GalleryFilters";
import GalleryLightbox from "./GalleryLightbox";

import {
  galleryImages,
  type GalleryCategory,
} from "../data/gallery";

export default function GalleryGrid() {
  const [activeCategory, setActiveCategory] =
    useState<GalleryCategory>("all");

  const [selectedIndex, setSelectedIndex] =
    useState<number | null>(null);

  const filteredImages = galleryImages.filter((image) =>
    activeCategory === "all"
      ? true
      : image.category === activeCategory
  );

  return (
    <section
      dir="rtl"
      className="bg-dark-background px-5 py-20 md:px-10 lg:px-16"
    >
      <div className="mx-auto max-w-7xl">

        {/* Section Heading */}
        <div className="mb-12 text-center">
          <span className="text-xs tracking-[0.25em] text-text-gold">
            OUR MOMENTS
          </span>

          <h2 className="mt-4 text-2xl font-bold text-white md:text-3xl">
            لحظاتی که ماندگار شدند
          </h2>

          <p className="mx-auto mt-4 max-w-xl text-sm leading-8 text-white/50">
            نگاهی به خاطرات، تلاش‌ها و افتخاراتی که
            در مسیر ورزش و پیشرفت رقم خورده‌اند.
          </p>
        </div>

        {/* Filters */}
        <div className="mb-12">
          <GalleryFilters
            activeCategory={activeCategory}
            onChange={(category) => {
              setActiveCategory(category);
              setSelectedIndex(null);
            }}
          />
        </div>

        {/* Gallery */}
        {filteredImages.length > 0 ? (
          <div className="grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-5 lg:grid-cols-4 ">

            {filteredImages.map((image, index) => (
              <button
                key={image.id}
                type="button"
                onClick={() => setSelectedIndex(index)}
                aria-label={`نمایش تصویر ${image.title}`}
               className="group relative aspect-[4/5] overflow-hidden rounded-xl bg-dark-surface text-right"
              >
                <Image
                  src={image.src}
                  alt={image.alt}
                  fill
                  sizes="(max-width: 768px) 50vw, (max-width: 1200px) 33vw, 25vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                />

                {/* Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-70 transition-opacity duration-500 group-hover:opacity-100 rounded-[10px]" />

                {/* Gold Border */}
               <div className="pointer-events-none absolute inset-0 rounded-xl border border-transparent transition-colors duration-500 group-hover:border-text-gold/70" />

                {/* Image Info */}
                <div className="absolute inset-x-0 bottom-0 p-4 transition-transform duration-500 group-hover:-translate-y-1">
                  <div className="mb-2 h-px w-8 bg-text-gold transition-all duration-500 group-hover:w-14" />

                  <h3 className="text-sm font-medium text-white md:text-base">
                    {image.title}
                  </h3>
                </div>

                {/* Zoom Icon */}
                <div className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center border border-white/30 bg-black/30 text-white opacity-0 backdrop-blur-sm transition-all duration-300 group-hover:opacity-100">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <circle cx="11" cy="11" r="7" />
                    <path d="m20 20-4-4" />
                    <path d="M11 8v6" />
                    <path d="M8 11h6" />
                  </svg>
                </div>
              </button>
            ))}

          </div>
        ) : (
          <p className="py-16 text-center text-sm text-white/50">
            تصویری در این دسته‌بندی وجود ندارد.
          </p>
        )}

        {/* Lightbox */}
        <GalleryLightbox
          images={filteredImages}
          index={selectedIndex ?? 0}
          open={selectedIndex !== null}
          onClose={() => setSelectedIndex(null)}
        />

      </div>
    </section>
  );
}
