
import Image from "next/image";
import Link from "next/link";

export default function RegistrationHero() {
  return (
    <section className="relative isolate flex min-h-[75svh] w-full items-center overflow-hidden bg-neutral-950">

      {/* Background Image */}
      <Image
        src="/images/registration/registration-hero.jpg"
        alt="Karate training"
        fill
        priority
        sizes="100vw"
        className="object-cover object-center"
      />

      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-black/50" />

      {/* Bottom Gradient */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/20" />

      {/* Content */}
      <div className="relative z-10 mx-auto w-full max-w-7xl px-6 py-32 md:px-12">
        <div className="max-w-2xl">

          <span className="mb-6 block text-xs font-medium tracking-[0.35em] text-[#c5aa6a]">
            START YOUR KARATE JOURNEY
          </span>

          <h1 className="text-5xl font-semibold leading-tight tracking-wide text-white md:text-7xl">
            BEGIN YOUR
            <br />
            <span className="text-[#c5aa6a]">JOURNEY</span>
          </h1>

          <p className="mt-7 max-w-lg text-sm leading-8 text-white/75 md:text-base">
            مسیر رشد، انضباط و قدرت را با ما آغاز کنید.
            اولین قدم برای ساختن نسخه قوی‌تر خودتان همین‌جاست.
          </p>

          <Link
            href="#programs"
            className="group mt-10 inline-flex items-center gap-5 border border-[#c5aa6a] px-7 py-4 text-sm text-[#c5aa6a] transition-all duration-300 hover:bg-[#c5aa6a] hover:text-black"
          >
            <span>مشاهده دوره‌ها</span>
            <span className="transition-transform duration-300 group-hover:-translate-x-1">
              ←
            </span>
          </Link>

        </div>
      </div>
    </section>
  );
}
