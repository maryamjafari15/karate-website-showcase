
import Image from "next/image";
import Link from "next/link";
import {
  ArrowLeft,
  Target,
  ShieldCheck,
  Medal,
} from "lucide-react";

const features = [
  {
    icon: Target,
    title: "تمرکز",
    description: "تقویت ذهن و توجه",
  },
  {
    icon: ShieldCheck,
    title: "انضباط",
    description: "ساختن شخصیت قوی",
  },
  {
    icon: Medal,
    title: "پیشرفت",
    description: "حرکت به سوی قهرمانی",
  },
];

export default function RegistrationHero() {
  return (
    <section
      dir="rtl"
      className="relative isolate flex h-[90svh] min-h-[600px] max-h-[850px] w-full items-center overflow-hidden bg-dark-background"
    >
      {/* Background */}
      <Image
        src="/images/registration/registration-hero.jpg"
        alt="تمرین هنرجویان کاراته"
        fill
        priority
        sizes="100vw"
        className="object-cover object-center"
      />

      {/* Overlays */}
      <div className="absolute inset-0 bg-black/55" />

      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/20" />

      {/* Main Content */}
      <div className="relative z-10 mx-auto w-full max-w-7xl px-6 pt-62 pb-16 md:px-12 md:py-32">

        <div className="flex flex-col items-center justify-center gap-12 lg:flex-row lg:gap-10">

          {/* Right Content */}
          <div className="w-full max-w-2xl">

            <span className="mb-6 block text-xs font-medium tracking-wide text-text-gold md:text-sm">
              مسیر خود را آغاز کنید
            </span>

            <h1 className="text-4xl font-bold leading-[1.5] text-white sm:text-5xl md:text-7xl">
              آغاز مسیر
              <br />
              <span className="text-text-gold">
                قهرمانی شما
              </span>
            </h1>

            <p className="mt-7 max-w-lg text-sm leading-9 text-white/75 md:text-base">
              مسیر رشد، انضباط و قدرت را با ما آغاز کنید.
              اولین قدم برای ساختن نسخه قوی‌تر خودتان
              همین‌جاست.
            </p>

            <Link
              href="#programs"
              className="group mt-10 inline-flex items-center gap-4 rounded-[10px] border border-text-gold px-7 py-3.5 text-sm font-medium text-text-gold transition-all duration-300 hover:-translate-y-1 hover:bg-text-gold hover:text-white"
            >
              <span>مشاهده دوره‌های آموزشی</span>

              <ArrowLeft
                size={18}
                strokeWidth={1.8}
                className="transition-transform duration-300 group-hover:-translate-x-1"
              />
            </Link>

          </div>

          {/* Features */}
          <div className="w-full max-w-md shrink-0 border border-white/10 bg-black/25 p-5 backdrop-blur-sm lg:max-w-[300px] rounded-[10px]">

            <div className="mb-6 flex items-center justify-between">
              <span className="text-xs tracking-wide text-text-gold">
                اصول راه کاراته
              </span>

              <span className="h-2 w-2 rounded-full bg-brand" />
            </div>

            <div className="flex flex-row items-start justify-between gap-3">

              {features.map((feature) => {
                const Icon = feature.icon;

                return (
                  <div
                    key={feature.title}
                    className="flex min-w-0 flex-1 flex-col items-center text-center"
                  >
                    <div className="mb-3 flex h-11 w-11 items-center justify-center border border-text-gold/30 text-text-gold">
                      <Icon size={20} strokeWidth={1.5} />
                    </div>

                    <h3 className="text-xs font-medium text-white md:text-sm">
                      {feature.title}
                    </h3>

                    <p className="mt-1 text-[10px] leading-6 text-white/50">
                      {feature.description}
                    </p>
                  </div>
                );
              })}

            </div>

            <div className="mt-6 h-px w-full bg-white/10" />

            <p className="mt-4 text-center text-[9px] tracking-wider text-white/40">
              DISCIPLINE · RESPECT · PERSEVERANCE
            </p>

          </div>

        </div>
      </div>

    </section>
  );
}
