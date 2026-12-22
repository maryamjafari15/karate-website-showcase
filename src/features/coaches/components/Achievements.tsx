
"use client";

import Image from "next/image";
import { Award, Medal, Trophy, ShieldCheck, ChevronLeft, ChevronRight } from "lucide-react";

import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Navigation, Pagination, EffectFade } from "swiper/modules";

import "swiper/css";
import "swiper/css/effect-fade";
import "swiper/css/pagination";

import { achievements } from "../data/coaches";

const icons = [Trophy, Medal, Award, ShieldCheck];



export default function Achievements() {
  return (
    <section
      dir="rtl"
      className="relative overflow-hidden bg-dark-surface py-20 md:py-28"
    >
    <div className="mx-auto grid w-[90%] max-w-7xl grid-cols-1 items-start gap-12 md:grid-cols-2 md:items-center md:gap-16">

        {/* Certificate Slider */}
       <div className="relative min-w-0">

  <div className="relative aspect-[4/3] w-full min-w-0 overflow-hidden bg-black/20 md:aspect-[5/4]">
         
<Swiper
  modules={[Autoplay, Navigation, Pagination, EffectFade]}
  effect="fade"
  fadeEffect={{ crossFade: true }}
  slidesPerView={1}
  loop
  speed={800}
  autoplay={{
    delay: 4000,
    disableOnInteraction: false,
    pauseOnMouseEnter: true,
  }}
  navigation={{
    nextEl: ".achievement-next",
    prevEl: ".achievement-prev",
  }}
  pagination={{
    el: ".achievement-pagination",
    clickable: true,
  }}
  className="!h-full !w-full"
>
  {achievements.map((item, index) => (
    <SwiperSlide key={item.id} className="!h-full">
      <div className="relative h-full w-full">
        <Image
          src={item.image}
          alt={item.title}
          fill
          priority={index === 0}
          sizes="(max-width: 768px) 90vw, 600px"
          className="object-cover"
        />

        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />

        
      </div>
    </SwiperSlide>
  ))}
</Swiper>


            {/* Navigation */}
            <div className="absolute bottom-5 left-5 z-10 flex gap-2">
              <button
                aria-label="تصویر قبلی"
                className="achievement-prev flex size-10 items-center justify-center border border-white/30 bg-black/30 text-white backdrop-blur-sm transition-colors hover:border-text-gold hover:text-text-gold"
              >
                <ChevronRight size={18} />
              </button>

              <button
                aria-label="تصویر بعدی"
                className="achievement-next flex size-10 items-center justify-center border border-white/30 bg-black/30 text-white backdrop-blur-sm transition-colors hover:border-text-gold hover:text-text-gold"
              >
                <ChevronLeft size={18} />
              </button>
            </div>

          </div>

          {/* Pagination */}
          <div className="achievement-pagination mt-5 flex justify-center gap-2 [&_.swiper-pagination-bullet]:!mx-0 [&_.swiper-pagination-bullet]:!h-1 [&_.swiper-pagination-bullet]:!w-4 [&_.swiper-pagination-bullet]:!rounded-none [&_.swiper-pagination-bullet]:!bg-white/20 [&_.swiper-pagination-bullet]:!opacity-100 [&_.swiper-pagination-bullet-active]:!w-9 [&_.swiper-pagination-bullet-active]:!bg-text-gold" />

        </div>

        {/* Achievement Content */}
        <div className="min-w-0 w-full">
          <span className="text-xs font-semibold tracking-[0.35em] text-text-gold">
            ACHIEVEMENTS
          </span>

          <h2 className="mt-4 text-3xl font-black text-white md:text-4xl">
            افتخارات و جوایز
          </h2>

          <p className="mt-5 text-sm leading-8 text-white/60">
            افتخارات حاصل سال‌ها تلاش، تمرین مستمر، تعهد
            و پشتکار مربیان و ورزشکاران باشگاه است.
          </p>

          <div className="mt-9 space-y-0">
            {achievements.map((item, index) => {
              const Icon = icons[index % icons.length];

              return (
                <div
                  key={item.id}
                  className="flex items-center gap-5 border-b border-white/10 py-5"
                >
                  <div className="flex size-11 shrink-0 items-center justify-center border border-text-gold/30">
                    <Icon className="size-5 text-text-gold" />
                  </div>

                  <div>
                    <h3 className="text-sm font-bold text-white md:text-base">
                      {item.title}
                    </h3>

                    <p className="mt-2 text-xs leading-6 text-white/50">
                      {item.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

      </div>
    </section>
  );
}
