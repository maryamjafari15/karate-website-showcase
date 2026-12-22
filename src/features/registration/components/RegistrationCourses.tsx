
import { courses } from "../data/Courses";
import CourseCard from "./CourseCard";

export default function RegistrationCourses() {
  return (
    <section
      id="programs"
      dir="rtl"
      className="bg-dark-background py-24 md:py-24"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">

        {/* Section Heading */}
        <div className="mb-16 flex flex-col justify-between gap-6 md:flex-row md:items-end">

          <div>
            <span className="text-xs font-medium tracking-wide text-text-gold">
              برنامه‌های آموزشی
            </span>

            <h2 className="mt-5 text-3xl font-bold text-white md:text-5xl">
              مسیر مناسب
              <span className="text-text-gold"> خود را انتخاب کنید</span>
            </h2>
          </div>

          
        </div>

        {/* Courses Grid */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-4">
          {courses.map((course) => (
            <CourseCard key={course.id} course={course} />
          ))}
        </div>

      </div>
    </section>
  );
}
