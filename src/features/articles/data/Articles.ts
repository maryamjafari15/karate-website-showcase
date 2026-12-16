
export interface Article {
  id: number;
  category: string;
  title: string;
  excerpt: string;
  image: string;
  readTime: string;
  date: string;
  href: string;
}

export const articles: Article[] = [
  {
    id: 1,
    category: "فلسفه کاراته",
    title: "کاراته؛ مسیری فراتر از مبارزه",
    excerpt:
      "کاراته تنها یک هنر رزمی نیست؛ مسیری برای شناخت خود، تقویت ذهن و ساختن شخصیتی قدرتمند است.",
    image: "/images/program/124.jpg",
    readTime: "۸ دقیقه مطالعه",
    date: "۱۴۰۵/۰۹/۲۰",
    href: "/articles/karate-philosophy",
  },
  {
    id: 2,
    category: "آموزش کاراته",
    title: "هنر اجرای صحیح کاتا",
    excerpt:
      "با اصول پایه کاتا، هماهنگی بدن و ذهن و اهمیت تمرین مستمر در کاراته آشنا شوید.",
    image: "/images/program/123.jpg",
    readTime: "۶ دقیقه مطالعه",
    date: "۱۴۰۵/۰۹/۱۵",
    href: "/articles/karate-kata",
  },
  {
    id: 3,
    category: "تربیت ذهن",
    title: "قدرت تمرکز و انضباط در کاراته",
    excerpt:
      "چگونه تمرینات کاراته به تقویت تمرکز، صبر و انضباط فردی در زندگی روزمره کمک می‌کنند؟",
    image: "/images/program/122.jpg",
    readTime: "۵ دقیقه مطالعه",
    date: "۱۴۰۵/۰۹/۱۰",
    href: "/articles/karate-discipline",
  },
  {
    id: 4,
    category: "تاریخچه",
    title: "ریشه‌های هنر رزمی کاراته",
    excerpt:
      "نگاهی به تاریخچه کاراته و تحول این هنر رزمی از اوکیناوا تا دنیای امروز.",
    image: "/images/program/123.jpg",
    readTime: "۹ دقیقه مطالعه",
    date: "۱۴۰۵/۰۹/۰۵",
    href: "/articles/karate-history",
  },
  {
    id: 5,
    category: "آموزش",
    title: "اولین قدم‌ها در مسیر کاراته",
    excerpt:
      "راهنمای شروع کاراته برای هنرجویان تازه‌کار و آشنایی با اصول اولیه تمرین.",
    image: "/images/program/122.jpg",
    readTime: "۴ دقیقه مطالعه",
    date: "۱۴۰۵/۰۹/۰۱",
    href: "/articles/karate-beginner",
  },
];
