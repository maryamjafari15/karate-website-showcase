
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
      <span className="mb-5 text-xs font-semibold tracking-[0.3em] text-[#a38e56]">
        ABOUT OUR DOJO
      </span>

      <h2 className="mb-6 text-3xl font-semibold leading-[1.8] text-[#292720] md:text-4xl">
        مسیری فراتر از
        <span className="block text-[#a38e56]">
          هنرهای رزمی
        </span>
      </h2>

      <p className="mb-5 w-full max-w-xl text-sm leading-9 text-[#77746c] md:text-base">
        باشگاه ما فضایی برای یادگیری، رشد و ساختن شخصیتی قوی‌تر است.
        ما در کنار آموزش اصولی کاراته، بر ارزش‌هایی مانند احترام،
        نظم، تمرکز و تلاش مستمر تأکید داریم.
      </p>

      <p className="mb-8 w-full max-w-xl text-sm leading-9 text-[#77746c] md:text-base">
        باور داریم کاراته تنها مجموعه‌ای از تکنیک‌ها نیست؛
        بلکه مسیری برای شناخت بهتر خود و دستیابی به تعادل
        در زندگی است.
      </p>

      <Link
        href="/about"
        className="group inline-flex items-center gap-3 rounded-[10px] bg-[#b82f32] px-7 py-3.5 text-sm font-medium text-white shadow-md shadow-[#b82f32]/20 transition-all duration-300 hover:-translate-y-1 hover:bg-[#982529] hover:shadow-lg hover:shadow-[#b82f32]/30"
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
