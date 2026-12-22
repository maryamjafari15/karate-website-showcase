
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import type { Course } from "../data/Courses";

interface CourseCardProps {
  course: Course;
}

export default function CourseCard({ course }: CourseCardProps) {
  return (
    <article className="group overflow-hidden rounded-xl border border-white/10 bg-dark-surface transition-colors duration-500 hover:border-text-gold/50">

      {/* Image */}
      <div className="relative aspect-[4/3] overflow-hidden">
        <Image
          src={course.image}
          alt={course.title}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
          className="object-cover transition-transform duration-700 group-hover:scale-105"
        />

        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />

        <span className="absolute right-5 top-5 text-sm font-medium text-text-gold">
          {course.number}
        </span>

        <span className="absolute bottom-5 right-5 text-xs text-white/80">
          {course.subtitle}
        </span>
      </div>

      {/* Content */}
      <div className="p-6">

        <h3 className="text-xl font-semibold text-white">
          {course.title}
        </h3>

        <p className="mt-4 min-h-[72px] text-sm leading-7 text-white/50">
          {course.description}
        </p>

        {/* Details */}
        <div className="mt-6 space-y-3 border-t border-white/10 pt-5">

          <div className="flex items-center justify-between text-xs">
            <span className="text-white/40">رده سنی</span>
            <span className="text-white/80">{course.age}</span>
          </div>

          <div className="flex items-center justify-between text-xs">
            <span className="text-white/40">سطح آموزشی</span>
            <span className="text-text-gold">{course.level}</span>
          </div>

          <div className="flex items-center justify-between text-xs">
            <span className="text-white/40">برنامه تمرین</span>
            <span className="text-white/80">{course.schedule}</span>
          </div>

        </div>

        {/* Link */}
        <Link
          href="#registration-form"
          className="mt-7 flex items-center justify-between border-t border-white/10 pt-5 text-sm text-text-gold transition-colors hover:text-white"
        >
          <span>درخواست ثبت‌نام</span>

          <ArrowLeft
            size={18}
            className="transition-transform duration-300 group-hover:-translate-x-1"
          />
        </Link>

      </div>
    </article>
  );
}
