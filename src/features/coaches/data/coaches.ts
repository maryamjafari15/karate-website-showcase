export interface Coach {
  id: number;
  name: string;
  title: string;
  specialty: string;
  image: string;
}

export const headCoach = {
  name: "استاد علی محمدی",
  title: "سرمربی باشگاه کاراته",
  dan: "دارنده کمربند دان ۶ کاراته",
  experience: "بیش از ۲۰ سال سابقه در آموزش و مسابقات کاراته",
  description:
    "متعهد به پرورش ورزشکاران حرفه‌ای و انسان‌هایی باانضباط، بااعتمادبه‌نفس و مسئولیت‌پذیر.",
  image: "/images/coach/head-instructor.jpg",
};

export const coaches: Coach[] = [
  {
    id: 1,
    name: "مربی نرگس احمدی",
    title: "مربی رسمی کاراته",
    specialty: "آموزش پایه و پیشرفته",
    image: "/images/coach/head-instructor.jpg",
  },
  {
    id: 2,
    name: "مربی امیر حسینی",
    title: "مربی رسمی کاراته",
    specialty: "کاراته کودکان",
    image: "/images/coach/head-instructor.jpg",
  },
  {
    id: 3,
    name: "مربی مهدی کریمی",
    title: "مربی رسمی کاراته",
    specialty: "آمادگی مسابقات",
    image: "/images/coach/head-instructor.jpg",
  },
  {
    id: 4,
    name: "مربی سارا رضایی",
    title: "مربی رسمی کاراته",
    specialty: "آموزش بانوان",
    image: "/images/coach/head-instructor.jpg",
  },
];





export interface Achievement {
  id: number;
  title: string;
  description: string;
  image: string;
}

export const achievements: Achievement[] = [
  {
    id: 1,
    title: "قهرمانی مسابقات کشوری کاراته",
    description: "کسب مقام در رقابت‌های رسمی کشوری",
    image: "/images/coach/certificate-2.jpg",
  },
  {
    id: 2,
    title: "مدال طلای مسابقات بین‌المللی",
    description: "افتخارآفرینی در رقابت‌های بین‌المللی",
    image: "/images/coach/certificate-2.jpg",
  },
  {
    id: 3,
    title: "دارنده کمربند دان کاراته",
    description: "دارای درجات رسمی و معتبر فنی",
    image: "/images/coach/certificate-2.jpg",
  },
  {
    id: 4,
    title: "مدرک مربیگری بین‌المللی",
    description: "دارای مدارک تخصصی مربیگری",
    image: "/images/coach/123.jpg",
  },
];
