
export interface Course {
  id: number;
  number: string;
  title: string;
  subtitle: string;
  description: string;
  image: string;
  age: string;
  level: string;
  schedule: string;
}

export const courses: Course[] = [
  {
    id: 1,
    number: "01",
    title: "کاراته کودکان",
    subtitle: "آغاز مسیر قهرمانی",
    description:
      "پرورش اعتمادبه‌نفس، تمرکز و انضباط در کنار یادگیری اصول هنر رزمی کاراته.",
    image: "/images/registration/courses/kids.jpg",
    age: "۶ تا ۱۲ سال",
    level: "مبتدی",
    schedule: "۳ جلسه در هفته",
  },
  {
    id: 2,
    number: "02",
    title: "کاراته نوجوانان",
    subtitle: "ساختن قدرت و اراده",
    description:
      "تقویت مهارت‌های فنی، آمادگی جسمانی و توسعه توانایی‌های فردی.",
    image: "/images/registration/courses/kids.jpg",
    age: "۱۳ تا ۱۷ سال",
    level: "مبتدی و متوسط",
    schedule: "۳ جلسه در هفته",
  },
  {
    id: 3,
    number: "03",
    title: "کاراته بزرگسالان",
    subtitle: "قدرت در کنار انضباط",
    description:
      "آموزش اصولی کاراته، افزایش آمادگی جسمانی و تقویت مهارت‌های رزمی.",
    image: "/images/registration/courses/kids.jpg",
    age: "۱۸ سال به بالا",
    level: "تمام سطوح",
    schedule: "۳ جلسه در هفته",
  },
  {
    id: 4,
    number: "04",
    title: "دوره پیشرفته",
    subtitle: "حرکت فراتر از محدودیت",
    description:
      "تمرکز بر تکنیک‌های تخصصی، ارتقای سطح مبارزه و آمادگی برای رقابت.",
    image: "/images/registration/courses/Kids.jpg",
    age: "با ارزیابی مربی",
    level: "پیشرفته",
    schedule: "متناسب با برنامه مربی",
  },
];
