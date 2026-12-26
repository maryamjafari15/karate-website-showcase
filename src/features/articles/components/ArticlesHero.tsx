import Image from "next/image";

export default function ArticlesHero() {
  return (
    <section
      dir="rtl"
      className="relative flex min-h-[550px] h-[90svh] max-h-[850px] w-full items-center justify-center overflow-hidden bg-dark-background"
    >
      {/* Background Image */}
      <Image
        src="/images/coach/coach-hero-bg.jpg"
        alt=""
        fill
        priority
        sizes="100vw"
        className="object-cover object-center"
      />

      {/* Dark Overlay */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-black/60"
      />

      {/* Burgundy Lighting */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_45%,var(--brand)_0%,var(--brand-dark)_35%,transparent_80%)] opacity-40"
      />

      {/* Cinematic Gradient */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-dark-background via-transparent to-black/30"
      />

      {/* Content */}
      <div className="relative z-10 mx-auto w-[90%] max-w-5xl text-center">
        <span
          dir="ltr"
          className="mb-6 block text-xs font-medium tracking-[0.35em] text-[var(--brand)] md:text-sm"
        >
          KARATE MAGAZINE
        </span>

        <h1 className="text-4xl font-black leading-relaxed text-white md:text-6xl lg:text-7xl">
          مجله باشگاه

          <span className="mt-2 block text-[var(--brand)]">
            دنیای کاراته
          </span>
        </h1>

        <p className="mx-auto mt-7 max-w-2xl text-sm leading-8 text-white/75 md:text-base md:leading-9">
          آموزش، تکنیک‌ها، اخبار و تازه‌ترین رویدادهای دنیای
          کاراته را در مجله باشگاه دنبال کنید.
        </p>
      </div>
    </section>
  );
}