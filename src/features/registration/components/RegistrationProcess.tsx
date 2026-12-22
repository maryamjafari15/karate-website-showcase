import {
  ClipboardList,
  MessageCircle,
  GraduationCap,
} from "lucide-react";

const steps = [
  {
    number: "01",
    icon: ClipboardList,
    title: "انتخاب دوره",
    description:
      "با توجه به سن، علاقه و سطح مهارت خود، دوره آموزشی مناسب را انتخاب کنید.",
  },
  {
    number: "02",
    icon: MessageCircle,
    title: "ثبت درخواست",
    description:
      "اطلاعات اولیه خود را در فرم ثبت‌نام وارد کنید تا درخواست شما بررسی شود.",
  },
  {
    number: "03",
    icon: GraduationCap,
    title: "شروع آموزش",
    description:
      "پس از هماهنگی و تکمیل مراحل پذیرش، مسیر یادگیری کاراته را آغاز کنید.",
  },
];

export default function RegistrationProcess() {
  return (
    <section
      dir="rtl"
      className="bg-dark-background py-24 md:py-32"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="mx-auto mb-16 max-w-2xl text-center">
          <span className="text-xs font-medium text-text-gold">
            مسیر ورود به باشگاه
          </span>

          <h2 className="mt-5 text-3xl font-bold leading-relaxed text-white md:text-5xl">
            شروع مسیر شما
            <span className="text-text-gold"> ساده است</span>
          </h2>

          <p className="mt-5 text-sm leading-8 text-white/50">
            برای پیوستن به خانواده کاراته ما، کافی است این سه مرحله را
            دنبال کنید.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
          {steps.map((step) => {
            const Icon = step.icon;

            return (
              <article
                key={step.number}
                className="group relative border border-white/10 bg-dark-surface p-8 transition-colors duration-300 hover:border-text-gold/40 rounded-[10px]"
              >
                <div className="flex items-center justify-between">
                  <span className="text-4xl font-light text-text-gold/40">
                    {step.number}
                  </span>

                  <div className="flex h-12 w-12 items-center justify-center border border-text-gold/30 text-text-gold transition-colors duration-300 group-hover:bg-text-gold group-hover:text-dark-background">
                    <Icon size={22} strokeWidth={1.5} />
                  </div>
                </div>

                <h3 className="mt-8 text-xl font-semibold text-white">
                  {step.title}
                </h3>

                <p className="mt-4 text-sm leading-8 text-white/50">
                  {step.description}
                </p>

                <div className="mt-8 h-px w-full bg-white/10 transition-colors duration-300 group-hover:bg-text-gold/50" />
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}