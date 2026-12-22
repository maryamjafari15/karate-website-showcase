
"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import styles from "./Philosophy.module.css";

export default function Philosophy() {
  return (
    <section
      id="philosophy"
      className={styles.philosophy}
    >
      {/* Mountain Background */}
      <div className={styles.mountains}>
        <Image
          src="/images/philosophy/mountains.webp"
          alt=""
          fill
          sizes="100vw"
          className={styles.mountainsImage}
        />
      </div>

      <div className={styles.container}>

{/* Text Content */}
<motion.div
  className={styles.content}
  initial={{ opacity: 0, y: 25 }}
  whileInView={{ opacity: 1, y: 0 }}
  viewport={{ once: true, amount: 0.3 }}
  transition={{ duration: 0.9 }}
>
  <span className={styles.eyebrow}>
    فلسفه و مسیر کاراته
  </span>

  <h2 className={styles.title}>
    فلسفه کاراته
  </h2>

  <div className={styles.description}>
    <p>
      کاراته تنها یک هنر رزمی نیست؛ مسیری برای شناخت
      خویشتن، پرورش اراده و رسیدن به تعادل میان جسم و ذهن است.
    </p>

    <p>
      در این مسیر، هر تمرین فرصتی برای یادگیری است.
      با انضباط، احترام و پشتکار می‌آموزیم که قدرت واقعی
      نه در غلبه بر دیگران، بلکه در غلبه بر ضعف‌های خودمان است.
    </p>

    <p>
      باور ما این است که کاراته فراتر از مبارزه است؛
      راهی برای ساختن شخصیتی قوی‌تر، ذهنی آرام‌تر
      و انسانی بهتر در زندگی.
    </p>
  </div>
</motion.div>

        {/* Japanese Calligraphy */}
        <motion.div
          className={styles.calligraphy}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.2 }}
        >
          <Image
            src="/images/philosophy/calligraphy.png"
            alt="Japanese calligraphy"
            width={280}
            height={420}
            className={styles.calligraphyImage}
          />
        </motion.div>

    

      </div>
    </section>
  );
}
