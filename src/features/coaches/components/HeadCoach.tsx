import Image from "next/image";
import { Award, Medal, Trophy } from "lucide-react";

import { headCoach } from "../data/coaches";

export default function HeadCoach() {
  return (
    <section
      dir="rtl"
      className="relative overflow-hidden bg-dark-background py-20 md:py-28"
    >
      <div className="mx-auto grid w-[90%] max-w-7xl items-center gap-12 md:grid-cols-2 md:gap-16">

        {/* Coach Image */}
        <div className="relative mx-auto w-full max-w-[480px]">
          <div className="absolute -left-5 top-10 h-[75%] w-[75%] rounded-full border border-text-gold/30" />

          <div className="relative aspect-[4/5] overflow-hidden bg-dark-surface">
            <Image
              src={headCoach.image}
              alt={headCoach.name}
              fill
              sizes="(max-width: 768px) 90vw, 480px"
              className="object-cover grayscale"
            />

            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
          </div>
        </div>

        {/* Coach Information */}
        <div className="relative z-10">
          <span className="text-xs font-semibold tracking-[0.3em] text-text-gold">
            HEAD COACH
          </span>

          <h2 className="mt-5 text-3xl font-black text-white md:text-5xl">
            {headCoach.name}
          </h2>

          <p className="mt-4 text-base font-semibold text-text-gold">
            {headCoach.title}
          </p>

          <p className="mt-7 text-sm leading-9 text-white/65 md:text-base">
            {headCoach.description}
          </p>

          <div className="my-8 space-y-5">
            <div className="flex items-center gap-4 text-sm text-white/80">
              <Medal className="size-5 shrink-0 text-text-gold" />
              <span>{headCoach.dan}</span>
            </div>

            <div className="flex items-center gap-4 text-sm text-white/80">
              <Award className="size-5 shrink-0 text-text-gold" />
              <span>{headCoach.experience}</span>
            </div>

            <div className="flex items-center gap-4 text-sm text-white/80">
              <Trophy className="size-5 shrink-0 text-text-gold" />
              <span>آموزش و پرورش نسل جدید ورزشکاران</span>
            </div>
          </div>

          <div className="border-r-2 border-text-gold pr-5">
            <p className="text-sm italic leading-8 text-white/60">
              «هدف ما تنها تربیت ورزشکار نیست؛ هدف ما پرورش
              انسان‌هایی قدرتمند، منضبط و بااعتمادبه‌نفس است.»
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}