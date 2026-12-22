import {
  Brain,
  ShieldCheck,
  HeartPulse,
  Trophy,
} from "lucide-react";

const benefits = [
  {
    icon: Brain,
    title: "تمرکز و آرامش ذهن",
    description:
      "تقویت تمرکز، کنترل ذهن و افزایش توانایی تصمیم‌گیری.",
  },
  {
    icon: ShieldCheck,
    title: "اعتمادبه‌نفس",
    description:
      "پرورش خودباوری، اراده و توانایی روبه‌رو شدن با چالش‌ها.",
  },
  {
    icon: HeartPulse,
    title: "سلامت و آمادگی جسمانی",
    description:
      "کمک به افزایش قدرت، انعطاف‌پذیری و استقامت بدنی.",
  },
  {
    icon: Trophy,
    title: "رشد و پیشرفت",
    description:
      "حرکت مستمر در مسیر یادگیری، پیشرفت فردی و دستیابی به اهداف.",
  },
];

export default function RegistrationBenefits() {
  return (
    <section
      dir="rtl"
      className="bg-dark-background py-24 md:py-32"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-2 lg:items-center">
          {/* Heading */}
          <div>
            <span className="text-xs font-medium text-text-gold">
              فراتر از یک ورزش
            </span>

            <h2 className="mt-5 text-3xl font-bold leading-relaxed text-white md:text-5xl">
              کاراته؛
              <br />
              <span className="text-text-gold">
                مسیری برای رشد
              </span>
            </h2>

            <p className="mt-7 max-w-lg text-sm leading-9 text-white/50 md:text-base">
              کاراته تنها مجموعه‌ای از تکنیک‌های رزمی نیست؛
              فرصتی برای شناخت توانایی‌ها، تقویت ذهن و ساختن
              شخصیتی منظم‌تر و قدرتمندتر است.
            </p>
          </div>

          {/* Benefits */} 
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2  ">
            {benefits.map((benefit, index) => {
              const Icon = benefit.icon;

              return (
                <article
                  key={benefit.title}
                  className="border border-white/10 bg-dark-surface p-6 transition-colors duration-300 hover:border-text-gold/40 rounded-[10px]"
                >
                  <div className="mb-6 flex h-12 w-12 items-center justify-center border border-text-gold/30 text-text-gold">
                    <Icon size={22} strokeWidth={1.5} />
                  </div>

                  <h3 className="text-base font-semibold text-white">
                    {benefit.title}
                  </h3>

                  <p className="mt-3 text-xs leading-7 text-white/50">
                    {benefit.description}
                  </p>

                  <span className="mt-5 block text-xs text-text-gold/50">
                    0{index + 1}
                  </span>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}