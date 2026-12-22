
"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowLeft } from "lucide-react";

export default function AboutContent() {
  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      className="flex w-full min-w-0 max-w-full flex-col items-start"
    >
      <span className="mb-5 text-xs font-semibold tracking-[0.3em] text-text-gold">
        ABOUT OUR DOJO
      </span>

      <h2 className="mb-6 text-3xl font-semibold leading-[1.8] text-foreground md:text-4xl">
        مسیری فراتر از
        <span className="block text-text-gold">
          هنرهای رزمی
        </span>
      </h2>

      <p className="mb-5 w-full max-w-xl text-sm leading-9 text-text-secondary md:text-base">
        باشگاه ما فضایی برای یادگیری، رشد و ساختن شخصیتی قوی‌تر است.
        ما در کنار آموزش اصولی کاراته، بر ارزش‌هایی مانند احترام،
        نظم، تمرکز و تلاش مستمر تأکید داریم.
      </p>

      <p className="mb-8 w-full max-w-xl text-sm leading-9 text-text-secondary md:text-base">
        باور داریم کاراته تنها مجموعه‌ای از تکنیک‌ها نیست؛
        بلکه مسیری برای شناخت بهتر خود و دستیابی به تعادل
        در زندگی است.
      </p>

      <Link
        href="/about"
          className="btn-primary"
        >

        <span>بیشتر درباره ما</span>

        <ArrowLeft
          size={18}
          strokeWidth={1.8}
          className="transition-transform duration-300 group-hover:-translate-x-1"
        />
      </Link>
    </motion.div>
  );
}
