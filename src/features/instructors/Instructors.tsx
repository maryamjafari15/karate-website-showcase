
"use client";

import Image from "next/image";
import { motion } from "framer-motion";

import {
  headInstructor,
  seniorInstructors,
} from "./data/instructors";

export default function Instructors() {
  return (
    <section
      id="instructors"
      dir="rtl"
      className="relative overflow-hidden bg-[#faf9f6] py-20 md:py-28"
    >
      <div className="mx-auto w-[88%] max-w-[1180px]">

        {/* Section Heading */}
        <motion.div
          className="mb-14 max-w-[650px] md:mb-20"
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <span className="mb-5 block text-[11px] font-semibold tracking-[2px] text-[#a38e56]">
            ۰۱ / تیم مربیان
          </span>

          <h2 className="mb-5 text-4xl font-medium leading-tight text-[#202124] md:text-6xl">
            استادان و
            <span className="text-[#b82f32]"> مربیان ما</span>
          </h2>

          <p className="max-w-[420px] text-sm leading-9 text-[#77736c]">
            تجربه، تعهد و روح هنرهای رزمی؛
            در کنار استادانی که مسیر پیشرفت را برای شما هموار می‌کنند.
          </p>
        </motion.div>

        {/* Head Instructor */}
        <motion.article
          className="mb-20 grid grid-cols-1 items-center gap-10 md:mb-28 md:grid-cols-2 md:gap-20"
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >

          {/* Instructor Image */}
          <div className="relative flex min-h-[380px] items-center justify-center md:min-h-[500px]">

            {/* Circle Background */}
            <div className="absolute aspect-square w-[78%] rounded-full bg-[#e9e1d3] opacity-70">

              <div className="absolute -inset-3 rounded-full border-2 border-[#a38e56]/50" />

              <div className="absolute -inset-5 rotate-[-12deg] scale-x-[0.94] rounded-full border border-[#a38e56]/30" />

            </div>

            {/* Circular Image */}
            <div className="relative z-10 aspect-square w-[78%] overflow-hidden rounded-full">

              <Image
                src={headInstructor.image}
                alt={headInstructor.name}
                fill
                sizes="(max-width: 768px) 85vw, 40vw"
                className="object-cover object-center"
              />

            </div>

            {/* Image Number */}
            <span className="absolute bottom-2 right-0 z-20 font-serif text-5xl text-[#a38e56]">
              ۰۱
            </span>

          </div>

          {/* Instructor Information */}
          <div className="max-w-[440px]">

            <span className="mb-5 block text-xs font-bold text-[#b82f32]">
              استاد ارشد مجموعه
            </span>

            <h3 className="mb-4 text-4xl font-medium text-[#202124] md:text-5xl">
              {headInstructor.name}
            </h3>

            <span className="mb-3 block text-sm font-semibold text-[#a38e56]">
              {headInstructor.rank}
            </span>

            <span className="block text-xs text-[#88837a]">
              {headInstructor.experience}
            </span>

            <p className="my-7 text-sm leading-9 text-[#68645e]">
              {headInstructor.description}
            </p>

            <a
              href="/instructors/head-instructor"
              className="group inline-flex items-center gap-4 border-b border-[#a38e56] pb-2 text-xs font-bold text-[#202124] transition-all duration-300 hover:gap-6 hover:text-[#b82f32]"
            >
              مشاهده رزومه کامل
              <span className="text-lg text-[#b82f32]">↖</span>
            </a>

          </div>
        </motion.article>

        {/* Senior Instructors */}
        <div className="border-t border-[#e6e0d6] pt-12">

          <div className="mb-9 flex items-center justify-between">

            <h3 className="text-2xl font-medium text-[#202124] md:text-3xl">
              مربیان ارشد
            </h3>

            <span className="text-xs tracking-widest text-[#a38e56]">
              ۰۲ — ۰۳
            </span>

          </div>

          <div className="grid grid-cols-1 gap-10 md:grid-cols-2 md:gap-12">

            {seniorInstructors.map((instructor, index) => (

              <motion.article
                key={instructor.id}
                className="grid grid-cols-[0.85fr_1fr] items-center gap-5"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.7,
                  delay: index * 0.15,
                }}
              >

                {/* Image */}
                <div className="relative aspect-[4/5] overflow-hidden bg-[#eee9df]">

                  <Image
                    src={instructor.image}
                    alt={instructor.name}
                    fill
                    sizes="(max-width: 768px) 45vw, 25vw"
                    className="object-cover object-top transition-transform duration-700 hover:scale-105"
                  />

                </div>

                {/* Information */}
                <div>

                  <span className="mb-3 block text-[11px] font-bold text-[#b82f32]">
                    {instructor.role}
                  </span>

                  <h4 className="mb-3 text-xl font-medium text-[#202124] md:text-2xl">
                    {instructor.name}
                  </h4>

                  <span className="mb-2 block text-xs font-semibold text-[#a38e56]">
                    {instructor.rank}
                  </span>

                  <p className="mb-5 text-[11px] leading-7 text-[#88837a]">
                    {instructor.experience}
                  </p>

                  <a
                    href={`/instructors/${instructor.id}`}
                    className="inline-flex items-center gap-3 border-b border-[#a38e56] pb-2 text-[10px] font-bold text-[#202124] transition-all hover:gap-5 hover:text-[#b82f32]"
                  >
                    مشاهده رزومه
                    <span className="text-base text-[#b82f32]">↖</span>
                  </a>

                </div>

              </motion.article>

            ))}

          </div>
        </div>

      </div>
    </section>
  );
}
