
import ProgramCard, { type Program } from "./components/ProgramCard";

const programs: Program[] = [
  {
    id: 1,
    number: "۰۱",
    title: "کاراته کودکان",
    subtitle: "آغاز مسیر قهرمانی",
    description:
      "پرورش اعتمادبه‌نفس، تمرکز و انضباط در کنار یادگیری اصول هنر رزمی کاراته.",
    image: "/images/program/122.jpg",
    level: "مبتدی",
    age: "۵ تا ۱۲ سال",
  },
  {
    id: 2,
    number: "۰۲",
    title: "کاراته نوجوانان و بزرگسالان",
    subtitle: "قدرت در کنار انضباط",
    description:
      "توسعه مهارت‌های فردی، آمادگی جسمانی و تسلط بر تکنیک‌های کاراته.",
    image: "/images/program/123.jpg",
    level: "تمام سطوح",
    age: "۱۳ سال به بالا",
  },
  {
    id: 3,
    number: "۰۳",
    title: "آموزش حرفه‌ای",
    subtitle: "فراتر از محدودیت‌ها",
    description:
      "تمرینات تخصصی و هدفمند برای ارتقای سطح فنی و آمادگی حضور در مسابقات.",
    image: "/images/program/124.jpg",
    level: "پیشرفته",
    age: "با ارزیابی مربی",
  },
];

export default function Programs() {
  return (
    <section
      id="programs"
      dir="rtl"
      className="relative overflow-hidden bg-background px-6 py-24 md:px-12 lg:px-20 lg:py-32"
    >
      <div className="mx-auto max-w-7xl">

        {/* Header */}
        <div className="mb-16 grid grid-cols-1 gap-8 lg:mb-20 lg:grid-cols-2 lg:items-end">

          <div>
            <span className="mb-6 block text-xs font-semibold tracking-[0.3em] text-text-gold">
              مسیر یادگیری
            </span>

            <h2 className="text-4xl font-bold leading-[1.7] text-foreground md:text-5xl lg:text-6xl">
              هنر کاراته،
              <br />
              <span className="font-normal text-text-gold">
                مسیری برای زندگی
              </span>
            </h2>
          </div>

          <div className="flex flex-col gap-5 lg:items-start lg:pb-3">
            <p className="max-w-lg text-sm leading-9 text-text-secondary md:text-base">
              هر فرد مسیر منحصر‌به‌فردی برای پیشرفت دارد.
              برنامه‌های آموزشی ما با توجه به سن، توانایی
              و اهداف هنرجویان طراحی شده‌اند تا هر قدم،
              شروعی برای رشد بیشتر باشد.
            </p>

            <div className="flex items-center gap-3 text-xs tracking-widest text-text-gold">
              <span className="h-px w-10 bg-gold-light" />
              DISCOVER YOUR PATH
            </div>
          </div>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
          {programs.map((program) => (
            <ProgramCard
              key={program.id}
              program={program}
            />
          ))}
        </div>

        {/* Bottom */}
        <div className="mt-16 flex flex-col items-center justify-between gap-5 border-t border-border pt-8 md:flex-row">
          <p className="text-sm text-text-secondary">
            قدم اول را بردار؛ مسیر پیشرفت از همین‌جا آغاز می‌شود.
          </p>

          <span className="text-sm font-semibold text-text-gold">
            一歩ずつ — قدم به قدم
          </span>
        </div>

      </div>
    </section>
  );
}
