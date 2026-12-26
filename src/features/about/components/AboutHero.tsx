import VideoBackground from "@/components/shared/VideoBackground";
import styles from "./AboutHero.module.css";

export default function AboutHero() {
  return (
    <section
      dir="rtl"
      aria-labelledby="about-hero-title"
      className="relative flex h-[55svh] min-h-[400px] max-h-[650px] items-center justify-center overflow-hidden bg-dark-background"
    >
      <VideoBackground src="/videos/hero-background.mp4" />

      <div
        aria-hidden="true"
        className={styles.overlay}
      />

      <div
        className={`${styles.content} relative z-10 mx-auto flex max-w-3xl flex-col items-center px-6 text-center`}
      >
        <span
          dir="ltr"
          className="mb-4 text-xs font-medium tracking-[0.3em] text-text-gold"
        >
          ABOUT US
        </span>

        <h1
          id="about-hero-title"
          className="text-4xl font-bold text-white md:text-6xl"
        >
          درباره ما
        </h1>

        <div
          aria-hidden="true"
          className="my-5 h-px w-16 bg-text-gold"
        />

        <p className="text-sm leading-8 text-white/75 md:text-lg">
          آشنایی با هویت، ارزش‌ها و مسیر فعالیت مجموعه ما
        </p>
      </div>
    </section>
  );
}