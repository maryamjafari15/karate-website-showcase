export default function ContactForm() {
const inputStyle =
  "w-full rounded-[10px] border border-white/15 " +
  "bg-dark-surface px-4 py-3 text-white outline-none " +
  "transition-colors duration-300 " +
  "placeholder:text-white/35 focus:border-text-gold";

  return (
    <div className="flex flex-col gap-5">
      <label className="flex flex-col gap-2 text-sm text-white">
        نام و نام خانوادگی

        <input
          type="text"
          placeholder="نام خود را وارد کنید"
          className={inputStyle}
        />
      </label>

      <label className="flex flex-col gap-2 text-sm text-white">
        شماره تماس

        <input
          type="tel"
          dir="ltr"
          placeholder="09..."
          className={inputStyle}
        />
      </label>

      <label className="flex flex-col gap-2 text-sm text-white">
        موضوع پیام

        <input
          type="text"
          placeholder="موضوع پیام"
          className={inputStyle}
        />
      </label>

      <label className="flex flex-col gap-2 text-sm text-white">
        متن پیام

        <textarea
          rows={6}
          placeholder="پیام خود را بنویسید..."
          className={`${inputStyle} resize-y`}
        />
      </label>

      <button
        type="button"
        disabled
        className="bg-text-gold px-6 py-3 font-semibold text-dark-background rounded-[10px] "
      >
        ارسال پیام
      </button>
    </div>
  );
}