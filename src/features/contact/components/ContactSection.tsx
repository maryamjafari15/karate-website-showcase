import ContactInfoCard from "./ContactInfoCard";
import ContactForm from "./ContactForm";
import ContactMap from "./ContactMap";

export default function ContactSection() {
  return (
    <section
      dir="rtl"
      className="bg-dark-background py-16 md:py-24"
    >
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid items-stretch gap-10 lg:grid-cols-2 lg:gap-16">

          {/* Right Column — Contact Form */}
          <div className="flex flex-col">
            <h2 className="text-3xl font-bold text-white md:text-4xl">
              برای ما پیام بفرستید
            </h2>

            <div className="my-5 h-px w-14 bg-text-gold" />

            <p className="mb-8 leading-8 text-white/65">
              برای دریافت اطلاعات بیشتر درباره مجموعه،
              سوالات و پیشنهادات خود را با ما در میان بگذارید.
            </p>

            <ContactForm />
          </div>

          {/* Left Column — Contact Information */}
          <div className="flex min-w-0 flex-col gap-5">

            <div className="grid grid-cols-2 gap-4">
              <ContactInfoCard
                type="phone"
                title="تلفن تماس"
                value="شماره تماس مجموعه"
              />

              <ContactInfoCard
                type="whatsapp"
                title="واتساپ"
                value="شماره واتساپ"
              />

              <ContactInfoCard
                type="email"
                title="ایمیل"
                value="ایمیل مجموعه"
              />

              <ContactInfoCard
                type="location"
                title="آدرس مجموعه"
                value="آدرس مجموعه"
              />
            </div>

            {/* Flexible Map */}
            <div className="flex min-h-[280px] flex-1">
              <ContactMap />
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}