import {
  BookOpen,
  ShieldCheck,
  Dumbbell,
  Brain,
} from "lucide-react";

const values = [
  {
    title: "اصالت",
    description: "پایبندی به ریشه‌ها و سنت‌های کاراته",
    icon: BookOpen,
  },
  {
    title: "احترام",
    description: "احترام به مربی، هم‌تمرینی و حریف",
    icon: ShieldCheck,
  },
  {
    title: "قدرت",
    description: "تقویت جسم با تمرین و پشتکار",
    icon: Dumbbell,
  },
  {
    title: "تمرکز",
    description: "پرورش ذهن و کنترل فردی",
    icon: Brain,
  },
];

export default function AboutValues() {
  return (
    <section
      dir="rtl"
      className="bg-dark-background pb-20 pt-16 md:pb-24 md:pt-20"
    >
      <div className="mx-auto max-w-7xl px-4 md:px-8">

        {/* Section heading */}
        <div className="mx-auto mb-16 max-w-2xl text-center">
          <span className="mb-3 block text-sm font-medium text-text-gold">
            هویت باشگاه
          </span>

          <h2 className="text-xl font-semibold leading-9 text-white md:text-3xl md:leading-relaxed">
            ارزش‌هایی که در مسیر کاراته به آن‌ها پایبندیم
          </h2>
        </div>

        {/* Values cards */}
        <div className="grid grid-cols-2 gap-x-3 gap-y-14 md:grid-cols-4 md:gap-x-5">

          {values.map(({ title, description, icon: Icon }) => (
            <article
              key={title}
              className="group relative flex flex-col items-center rounded-[10px] border border-white/10 bg-dark-surface px-3 pb-7 pt-14 text-center transition-colors duration-300 hover:border-text-gold/60 md:px-6 md:pb-9 md:pt-16"
            >
              {/* Circular icon */}
              <div className="absolute left-1/2 top-0 flex h-16 w-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-text-gold/50 bg-dark-background md:h-20 md:w-20">

                <div className="flex h-[80%] w-[80%] items-center justify-center rounded-full border border-text-gold/20">
                  <Icon
                    className="h-7 w-7 text-text-gold md:h-9 md:w-9"
                    strokeWidth={1.5}
                  />
                </div>

              </div>

              <h3 className="mb-2 text-base font-semibold text-white md:text-xl">
                {title}
              </h3>

              <p className="text-xs leading-7 text-white/65 md:text-sm md:leading-8">
                {description}
              </p>

            </article>
          ))}

        </div>
      </div>
    </section>
  );
}