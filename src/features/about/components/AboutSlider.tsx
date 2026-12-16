
"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, EffectFade } from "swiper/modules";
import type { Swiper as SwiperType } from "swiper";


import "swiper/css";
import "swiper/css/effect-fade";

import { aboutSlides } from "../data/aboutSlides";
import { ArrowLeft , ArrowRight } from "lucide-react";

export default function AboutSlider() {
  const swiperRef = useRef<SwiperType | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const total = aboutSlides.length;

  return (
    <div className="w-full">

      {/* Main Slider */}
      <div className="relative overflow-hidden rounded-sm bg-[#e9e1d3]">

        <Swiper
          modules={[Autoplay, EffectFade]}
          effect="fade"
          fadeEffect={{ crossFade: true }}
          loop
          speed={1000}
          autoplay={{
            delay: 5000,
            disableOnInteraction: false,
            pauseOnMouseEnter: true,
          }}
          onSwiper={(swiper) => {
            swiperRef.current = swiper;
          }}
          onSlideChange={(swiper) => {
            setActiveIndex(swiper.realIndex);
          }}
          className="w-full"
        >
          {aboutSlides.map((slide, index) => (
            <SwiperSlide key={slide.id}>
              <div className="relative aspect-[4/3] w-full md:aspect-[5/4]">

                <Image
                  src={slide.image}
                  alt={slide.alt}
                  fill
                  priority={index === 0}
                  sizes="(max-width: 768px) 90vw, 55vw"
                  className="object-cover"
                />

                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 to-transparent px-6 pb-7 pt-24">

                  <p className="text-sm font-medium text-white md:text-base">
                    {slide.caption}
                  </p>

                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>

        {/* Slide Counter */}
        <div className="absolute left-5 top-5 z-20 rounded-sm bg-white/90 px-4 py-2 text-sm backdrop-blur">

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
      <div className="mt-5 flex items-center justify-between">

        <div className="h-[2px] w-1/2 overflow-hidden bg-[#e5ded2]">
          <div
            className="h-full bg-[#b82f32] transition-all duration-500"
            style={{
              width: `${((activeIndex + 1) / total) * 100}%`,
            }}
          />
        </div>

        <div className="flex gap-3">

          <button
            type="button"
            onClick={() => swiperRef.current?.slidePrev()}
            aria-label="تصویر قبلی"
            className="flex h-10 w-10 items-center justify-center border border-[#dcd4c7] rounded-[10px] text-xl transition hover:border-[#b82f32] hover:bg-[#b82f32] hover:text-white"
          >
            <ArrowRight size={20} />
          </button>

          <button
            type="button"
            onClick={() => swiperRef.current?.slideNext()}
            aria-label="تصویر بعدی"
            className="flex h-10 w-10 items-center justify-center border border-[#dcd4c7] rounded-[10px] text-xl transition hover:border-[#b82f32] hover:bg-[#b82f32] hover:text-white"
          >
            <ArrowLeft size={20} />
          </button>

        </div>
      </div>
    </div>
  );
}
