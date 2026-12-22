"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import styles from "../styles/hero-section.module.css";
import { ArrowLeft, CirclePlay, ChevronDown } from "lucide-react";

export default function Hero() {
  return (
    <section className={styles.hero}>
      {/* Background */}
      <div className={styles.background}>
        <Image
          src="/images/hero/japan-background.png"
          alt=""
          fill
          priority
          sizes="100vw"
          className={styles.backgroundImage}
        />
      </div>

      {/* Main Layout */}
      <div className={styles.heroLayout}>
        {/* Hero Content - Left */}
        <motion.div
          className={styles.container}
          dir="rtl"
          initial={{ opacity: 0, y: 35 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: 0.9,
            ease: [0.22, 1, 0.36, 1],
            delay: 0.15,
          }}
        >
          <div className={styles.content}>
            <span className={styles.subtitle}>باشگاه تخصصی کاراته</span>

            <h1 className={styles.title}>
              <span>کاراته</span> برای ذهن و بدن
              <br />
              قدرت و انضباط
            </h1>

            <p className={styles.description}>
              تجربه‌ای متفاوت از هنر رزمی، با آموزش اصولی، تقویت اعتماد به نفس و
              ساختن نسلی قوی‌تر از خود.
            </p>

            <div className={styles.actions}>
              <Link href="/registration" className={styles.primaryButton}>
                همین حالا ثبت‌نام کنید
                <ArrowLeft size={18} />
              </Link>
              <Link href="#about" className={styles.secondaryButton}>
                مشاهده ویدیو
                <CirclePlay size={18} />
              </Link>
            </div>
          </div>
        </motion.div>

        {/* Artwork - Right */}

        <div className={styles.artwork}>
          {/* Enso Circle - First Animation */}
          <motion.div
            className={styles.ensoWrapper}
            initial={{ opacity: 0, y: 80, scale: 0.85 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{
              duration: 1.2,
              ease: [0.22, 1, 0.36, 1],
              delay: 0.1,
            }}
          >
            <Image
              src="/images/hero/enso-circle2.png"
              alt=""
              width={750}
              height={750}
              priority
              className={styles.enso}
            />
          </motion.div>

          {/* Karateka - Second Animation */}
          <motion.div
            className={styles.karatekaWrapper}
            initial={{ opacity: 0, y: 100 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 1.1,
              ease: [0.22, 1, 0.36, 1],
              delay: 0.65,
            }}
          >
            <Image
              src="/images/hero/karateka.png"
              alt="کاراته کار"
              width={650}
              height={650}
              priority
              className={styles.karateka}
            />
          </motion.div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <a href="#about" className={styles.scroll}>
        <ChevronDown size={22} />
      </a>
    </section>
  );
}
