import Image from "next/image";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function AboutIntroduction() {
  return (
    <section
      dir="rtl"
      className="bg-dark-background pb-16 md:pb-24"
    >
      <div className="mx-auto max-w-7xl px-4 md:px-8">

        <div className="grid items-stretch gap-4 md:grid-cols-[1.15fr_1fr] md:gap-6">

          {/* Academy image */}
          <div
            dir="ltr"
            className="relative min-h-[280px] overflow-hidden rounded-[10px] md:min-h-[420px]"
          >
            <Image
              src="/images/gallery/123.jpg"
              alt="فضای تمرین باشگاه کاراته"
              fill
              sizes="(max-width: 768px) 100vw, 55vw"
              className="object-cover grayscale"
            />

            <div className="absolute inset-0 bg-black/10" />
          </div>

          {/* Academy description */}
          <div className="flex flex-col items-start justify-center rounded-[10px] border border-white/10 bg-dark-surface p-6 md:p-10 lg:p-14">

            <span className="mb-3 text-sm font-medium text-text-gold">
              درباره باشگاه
            </span>

            <h2 className="text-3xl font-bold text-white lg:text-4xl">
              مسیر ما
            </h2>

            <span className="my-5 h-0.5 w-12 bg-text-gold" />

            <p className="text-sm leading-8 text-white/70 md:text-base md:leading-9">
              در باشگاه ما، کاراته تنها آموزش تکنیک‌های رزمی نیست؛
              بلکه مسیری برای رشد، احترام، پشتکار و خودشناسی است.
              ما تلاش می‌کنیم در محیطی حرفه‌ای و صمیمی، فرصتی
              برای پیشرفت جسمانی و ذهنی هنرجویان فراهم کنیم.
            </p>

            <Link
              href="/contact"
              className="mt-7 inline-flex items-center gap-3 rounded-full border border-text-gold px-6 py-3 text-sm font-medium text-text-gold transition-colors duration-300 hover:bg-text-gold hover:text-dark-background"
            >
              ارتباط با باشگاه
              <ArrowLeft size={17} />
            </Link>

          </div>
        </div>
      </div>
    </section>
  );
}