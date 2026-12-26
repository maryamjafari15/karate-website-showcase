import type {
  Article,
  ArticleCategory,
} from "../types/article";

export const articleCategories: ArticleCategory[] = [
  "آموزش",
  "تکنیک‌ها",
  "آمادگی جسمانی",
  "مسابقات",
  "اخبار باشگاه",
  "تاریخچه",
];

export const articles: Article[] = [
  {
    id: "1",
    slug: "karate-fundamentals",
    title: "اصول بنیادین کاراته برای شروع تمرین",
    description:
      "آشنایی با مبانی کاراته، نظم، تمرکز و مسیر پیشرفت در این هنر رزمی.",
    image: "/images/gallery/122.jpg",
    category: "آموزش",
    author: "تحریریه باشگاه",
    date: "۱۴۰۵/۰۹/۲۰",
    readingTime: 8,
    featured: true,
  },
  {
    id: "2",
    slug: "what-is-kata",
    title: "کاتا چیست و چرا اهمیت دارد؟",
    description:
      "بررسی نقش کاتا در یادگیری تکنیک‌ها و پیشرفت کاراته‌کاران.",
    image: "/images/gallery/123.jpg",
    category: "تکنیک‌ها",
    author: "تحریریه باشگاه",
    date: "۱۴۰۵/۰۹/۱۸",
    readingTime: 6,
  },
  {
    id: "3",
    slug: "flexibility-training",
    title: "بهترین تمرینات انعطاف‌پذیری برای کاراته",
    description:
      "تمریناتی برای افزایش دامنه حرکتی و بهبود عملکرد ورزشی.",
    image: "/images/gallery/124.jpg",
    category: "آمادگی جسمانی",
    author: "تحریریه باشگاه",
    date: "۱۴۰۵/۰۹/۱۵",
    readingTime: 5,
  },
  {
    id: "4",
    slug: "kumite-rules",
    title: "آشنایی با قوانین کومیته",
    description:
      "مروری بر اصول رقابت، امتیازگیری و آمادگی برای مسابقات.",
    image: "/images/gallery/124.jpg",
    category: "مسابقات",
    author: "تحریریه باشگاه",
    date: "۱۴۰۵/۰۹/۱۲",
    readingTime: 9,
  },
  {
    id: "5",
    slug: "karate-discipline",
    title: "نقش نظم و تمرکز در کاراته",
    description:
      "چگونه تمرین مستمر به تقویت ذهن و انضباط فردی کمک می‌کند؟",
    image: "/images/gallery/122.jpg",
    category: "آموزش",
    author: "تحریریه باشگاه",
    date: "۱۴۰۵/۰۹/۱۰",
    readingTime: 7,
  },
  {
    id: "6",
    slug: "karate-history",
    title: "نگاهی به تاریخچه هنر رزمی کاراته",
    description:
      "از ریشه‌های سنتی کاراته تا گسترش آن در جهان.",
    image: "/images/gallery/123.jpg",
    category: "تاریخچه",
    author: "تحریریه باشگاه",
    date: "۱۴۰۵/۰۹/۰۸",
    readingTime: 10,
  },
  {
    id: "7",
    slug: "karate-stances",
    title: "آشنایی با داجو و ایستایی‌های پایه",
    description:
      "معرفی ایستایی‌های مهم و نقش آن‌ها در اجرای صحیح تکنیک‌ها.",
    image: "/images/gallery/123.jpg",
    category: "تکنیک‌ها",
    author: "تحریریه باشگاه",
    date: "۱۴۰۵/۰۹/۰۵",
    readingTime: 6,
  },
];