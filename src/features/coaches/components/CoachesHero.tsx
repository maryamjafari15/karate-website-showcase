import Image from "next/image";

export default function CoachesHero() {
  return (
    <section
      dir="rtl"
      className="relative flex min-h-[550px] h-[90svh] max-h-[850px] w-full items-center justify-center overflow-hidden bg-dark-background"
    >
      {/* Background Image */}
      <Image
        src="/images/coach/coach-hero-bg.jpg"
        alt="مربی کاراته در حال اجرای تکنیک"
        fill
        priority
        sizes="100vw"
        className="object-cover object-center"
      />

      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-black/65" />

      {/* Gradient */}
      <div className="absolute inset-0 bg-gradient-to-t from-dark-background via-transparent to-black/30" />

      {/* Content */}
      <div className="relative z-10 mx-auto w-[90%] max-w-5xl text-center">
        <span className="mb-6 block text-xs font-medium tracking-[0.35em] text-text-gold md:text-sm">
          OUR COACHING TEAM
        </span>

        <h1 className="text-4xl font-black leading-relaxed text-white md:text-6xl lg:text-7xl">
          مربیان باشگاه
          <span className="mt-2 block text-text-gold">
            مسیر تجربه تا قهرمانی
          </span>
        </h1>

        <p className="mx-auto mt-7 max-w-2xl text-sm leading-8 text-white/75 md:text-base md:leading-9">
          همراهی مربیان باتجربه، تعهد به آموزش اصولی و پرورش نسلی
          قدرتمند، باانضباط و موفق.
        </p>
      </div>
    </section>
  );
}