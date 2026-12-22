
"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, EffectFade } from "swiper/modules";
import type { Swiper as SwiperType } from "swiper";

import "swiper/css";
import "swiper/css/effect-fade";

import { aboutSlides } from "../data/aboutSlides";
import { ArrowLeft, ArrowRight } from "lucide-react";

export default function AboutSlider() {
  const swiperRef = useRef<SwiperType | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const total = aboutSlides.length;

  return (
    <div className="w-full min-w-0 max-w-full">

      {/* Main Slider */}
      <div className="relative aspect-[4/3] w-full min-w-0 max-w-full overflow-hidden rounded-sm bg-[#e9e1d3] md:aspect-[5/4]">

        <Swiper
          modules={[Autoplay, EffectFade]}
          effect="fade"
          fadeEffect={{ crossFade: true }}
          slidesPerView={1}
          loop={total > 1}
          speed={1000}
          autoplay={
            total > 1
              ? {
                  delay: 5000,
                  disableOnInteraction: false,
                  pauseOnMouseEnter: true,
                }
              : false
          }
          observer
          observeParents
          onSwiper={(swiper) => {
            swiperRef.current = swiper;
            swiper.update();
          }}
          onSlideChange={(swiper) => {
            setActiveIndex(swiper.realIndex);
          }}
          className="absolute inset-0 h-full w-full min-w-0"
        >
          {aboutSlides.map((slide, index) => (
            <SwiperSlide key={slide.id} className="h-full">
              <div className="relative h-full w-full">

                <Image
                  src={slide.image}
                  alt={slide.alt}
                  fill
                  priority={index === 0}
                  sizes="(max-width: 768px) 100vw, 55vw"
                  className="object-cover"
                />

                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 to-transparent px-5 pb-6 pt-24 md:px-6 md:pb-7">

                  <p className="text-sm font-medium text-white md:text-base">
                    {slide.caption}
                  </p>

                </div>

              </div>
            </SwiperSlide>
          ))}
        </Swiper>

        {/* Slide Counter */}
        <div className="absolute left-4 top-4 z-20 rounded-sm bg-white/90 px-3 py-2 text-sm backdrop-blur md:left-5 md:top-5 md:px-4">

          <span className="font-semibold text-[#b82f32]">
            {(activeIndex + 1).toLocaleString("fa-IR")}
          </span>

          <span className="mx-2 text-[#a39b8d]">/</span>

          <span className="text-[#77736c]">
            {total.toLocaleString("fa-IR")}
          </span>

        </div>

      </div>

      {/* Controls */}
      <div className="mt-5 flex w-full min-w-0 items-center justify-between gap-4">

        <div className="h-[2px] min-w-0 flex-1 overflow-hidden bg-[#e5ded2]">

          <div
            className="h-full bg-brand-dark transition-all duration-500"
            style={{
              width: `${total ? ((activeIndex + 1) / total) * 100 : 0}%`,
            }}
          />

        </div>

        <div className="flex shrink-0 gap-2 md:gap-3">

          <button
            type="button"
            onClick={() => swiperRef.current?.slidePrev()}
            aria-label="تصویر قبلی"
            className="flex h-10 w-10 items-center justify-center rounded-[10px] border border-[#dcd4c7] text-xl transition hover:border-[#b82f32] hover:bg-[#b82f32] hover:text-white"
          >
            <ArrowRight size={20} />
          </button>

          <button
            type="button"
            onClick={() => swiperRef.current?.slideNext()}
            aria-label="تصویر بعدی"
            className="flex h-10 w-10 items-center justify-center rounded-[10px] border border-[#dcd4c7] text-xl transition hover:border-[#b82f32] hover:bg-[#b82f32] hover:text-white"
          >
            <ArrowLeft size={20} />
          </button>

        </div>

      </div>

    </div>
  );
}
