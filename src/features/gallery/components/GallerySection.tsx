
import Link from "next/link";

import GalleryMarquee from "./GalleryMarquee";
import {
  galleryRowOne,
  galleryRowTwo,
} from "../data/Gallery";
import { ArrowLeft } from "lucide-react";

export default function GallerySection() {
  return (
    <section
      dir="rtl"
      className="relative overflow-hidden bg-background py-24 md:py-32"
    >
      {/* Decorative Background */}
      <div className="pointer-events-none absolute -right-20 top-10 select-none text-[220px]  text-[#a38e56]/[0.04]">
        写
      </div>

      <div className="relative z-10 mb-14 px-5 text-center md:mb-20">
        <span className="mb-5 block text-[10px] font-semibold tracking-[5px] text-text-gold">
          MOMENTS OF THE DOJO
        </span>

        <h2 className="mb-5  text-3xl text-foreground md:text-5xl">
          لحظه‌هایی از مسیر
        </h2>

        <div className="mx-auto mb-6 h-px w-16 bg-text-gold" />

        <p className="mx-auto max-w-xl text-sm leading-8 text-text-secondary md:text-base">
          نگاهی به لحظه‌های تمرین، تلاش، دوستی و پیشرفت
          در مسیر هنر کاراته.
        </p>
      </div>

      {/* Image Marquees */}
     
<div className="mx-auto flex w-full max-w-[1800px] flex-col gap-6 px-3 sm:gap-8 sm:px-6 lg:gap-10 lg:px-10">
  <GalleryMarquee
    images={galleryRowOne}
    direction="right"
    duration={48}
  />

  <GalleryMarquee
    images={galleryRowTwo}
    direction="left"
    duration={55}
  />
</div>


      {/* View Gallery Button */}
      <div className="relative z-10 mt-14 text-center md:mt-16">
        <Link
          href="/gallery"
          className="group inline-flex items-center rounded-xl gap-5 border border-[#a38e56] px-8 py-4 text-sm text-[#8d7949] transition-all duration-300 hover:bg-[#a38e56] hover:text-white"
        >
          <span>مشاهده تمام تصاویر</span>

          <span className="transition-transform duration-300 group-hover:-translate-x-1">
            <ArrowLeft className="h-4 w-4" />
          </span>
        </Link>
      </div>
    </section>
  );
}
