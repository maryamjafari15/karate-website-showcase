"use client";

import { useState } from "react";
import { ArrowLeft, Send } from "lucide-react";

export default function RegistrationForm() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    // فعلاً ارسال اطلاعات به سرور پیاده‌سازی نشده است.
    setSubmitted(true);
  }

  return (
    <section
      id="registration-form"
      dir="rtl"
      className="bg-dark-background py-24 md:py-32"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-2 lg:gap-20">
          {/* Introduction */}
          <div>
            <span className="text-xs font-medium text-text-gold">
              قدم اول را بردارید
            </span>

            <h2 className="mt-5 text-3xl font-bold leading-relaxed text-white md:text-5xl">
              به خانواده ما
              <br />
              <span className="text-text-gold">
                بپیوندید
              </span>
            </h2>

            <p className="mt-7 max-w-lg text-sm leading-9 text-white/50">
              اگر آماده شروع یک مسیر تازه هستید، اطلاعات اولیه خود را
              وارد کنید. این فرم برای ثبت درخواست اولیه طراحی شده است.
            </p>

            <div className="mt-10 border-r-2 border-brand pr-5">
              <p className="text-sm leading-8 text-white/70">
                «قدرت واقعی از درون آغاز می‌شود؛
                هر قدم کوچک، شروع یک پیشرفت بزرگ است.»
              </p>
            </div>
          </div>

          {/* Form */}
          <div className="border border-white/10 bg-dark-background p-6 sm:p-8 md:p-10 rounded-[10px]">
            <div className="mb-8">
              <h3 className="text-xl font-semibold text-white">
                فرم درخواست ثبت‌نام
              </h3>

              <p className="mt-2 text-xs leading-7 text-white/40">
                لطفاً اطلاعات خود را با دقت وارد کنید.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label
                  htmlFor="fullName"
                  className="mb-3 block text-xs text-white/70"
                >
                  نام و نام خانوادگی
                </label>

                <input
                  id="fullName"
                  name="fullName"
                  type="text"
                  required
                  placeholder="نام کامل خود را وارد کنید"
                  className="w-full rounded-[10px] focus:outline-none focus:ring-0 border border-white/10 bg-dark-surface px-4 py-3.5 text-sm text-white outline-none transition-colors placeholder:text-white/25 focus:border-text-gold"
                />
              </div>

              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="phone"
                    className="mb-3 block text-xs text-white/70"
                  >
                    شماره تماس
                  </label>

                  <input
                    id="phone"
                    name="phone"
                    type="tel"
                    required
                    placeholder="09xxxxxxxxx"
                    className="w-full rounded-[10px] focus:outline-none focus:ring-0 border border-white/10 bg-dark-surface px-4 py-3.5 text-sm text-white outline-none transition-colors placeholder:text-white/25 focus:border-text-gold"
                  />
                </div>

                <div>
                  <label
                    htmlFor="age"
                    className="mb-3 block text-xs text-white/70"
                  >
                    سن
                  </label>

                  <input
                    id="age"
                    name="age"
                    type="number"
                    min="4"
                    max="100"
                    required
                    placeholder="سن شما"
                    className="w-full rounded-[10px] focus:outline-none focus:ring-0 border border-white/10 bg-dark-surface px-4 py-3.5 text-sm text-white outline-none transition-colors placeholder:text-white/25 focus:border-text-gold"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="course"
                  className="mb-3 block text-xs text-white/70"
                >
                  دوره موردعلاقه
                </label>

                <select
                  id="course"
                  name="course"
                  required
                  defaultValue=""
                  className="w-full rounded-[10px] focus:outline-none focus:ring-0 border border-white/10 bg-dark-surface px-4 py-3.5 text-sm text-white outline-none transition-colors focus:border-text-gold"
                >
                  <option value="" disabled>
                    انتخاب دوره
                  </option>

                  <option value="kids">کاراته کودکان</option>
                  <option value="teens">کاراته نوجوانان</option>
                  <option value="adults">کاراته بزرگسالان</option>
                  <option value="advanced">دوره پیشرفته</option>
                </select>
              </div>

              <div>
                <label
                  htmlFor="message"
                  className="mb-3 block text-xs text-white/70"
                >
                  توضیحات (اختیاری)
                </label>

                <textarea
                  id="message"
                  name="message"
                  rows={4}
                  placeholder="اگر نکته‌ای برای مطرح کردن دارید، اینجا بنویسید..."
                  className="w-full resize-none focus:outline-none focus:ring-0 rounded-[10px] border border-white/10 bg-dark-surface px-4 py-3.5 text-sm text-white outline-none transition-colors placeholder:text-white/25 focus:border-text-gold"
                />
              </div>

              <button
                type="submit"
                className="group flex w-full items-center justify-center gap-3 rounded-[10px] bg-brand px-6 py-4 text-sm font-medium text-white transition-colors duration-300 hover:bg-brand-dark"
              >
                <span>ثبت درخواست اولیه</span>

                <Send
                  size={17}
                  className="transition-transform duration-300 group-hover:-translate-x-1"
                />
              </button>

              {submitted && (
                <p
                  role="status"
                  className="text-center text-xs leading-7 text-text-gold"
                >
                  این فرم هنوز به سامانه ثبت‌نام متصل نیست.
                  اطلاعاتی ارسال نشده است.
                </p>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}