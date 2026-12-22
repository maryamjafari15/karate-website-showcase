
"use client";

import Image from "next/image";
import type { CSSProperties } from "react";

import styles from "./GalleryHero.module.css";

const galleryImages = [
  "/images/gallery/122.jpg",
  "/images/gallery/123.jpg",
  "/images/gallery/124.jpg",
  "/images/gallery/125.jpg",
  "/images/gallery/122.jpg",
  "/images/gallery/123.jpg",
];

const cardColors = [
  "142, 249, 252",
  "142, 252, 204",
  "142, 252, 157",
  "215, 252, 142",
  "252, 208, 142",
  "142, 202, 252",
];

export default function GalleryHero() {
  return (
    <section
      dir="rtl"
      className="relative flex min-h-[700px] flex-col items-center overflow-hidden bg-dark-background pt-40"
    >
      {/* Heading */}
      <div className="relative z-10 text-center">
        <span className="mb-5 block text-xs tracking-[0.3em] text-text-gold">
          MOMENTS & MEMORIES
        </span>

        <h1 className="text-4xl font-bold text-white md:text-6xl">
          گالری تصاویر
        </h1>

        <p className="mt-5 text-sm text-white/65 md:text-base">
          لحظاتی از تلاش، افتخار و مسیر پیشرفت هنرجویان ما
        </p>

        <div className="mx-auto mt-7 h-px w-20 bg-text-gold" />
      </div>

      {/* 3D Rotating Gallery */}
      <div className={styles.wrapper}>
        <div
          className={styles.inner}
          style={
            {
              "--quantity": galleryImages.length,
            } as CSSProperties
          }
        >
          {galleryImages.map((src, index) => (
            <div
              key={`${src}-${index}`}
              className={styles.card}
              style={
                {
                  "--index": index,
                  "--color-card": cardColors[index],
                } as CSSProperties
              }
            >
              <div className={styles.img}>
                <Image
                  src={src}
                  alt={`تصویر گالری باشگاه ${index + 1}`}
                  fill
                  sizes="(max-width: 768px) 130px, 160px"
                  className="object-cover"
                  priority={index < 2}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
