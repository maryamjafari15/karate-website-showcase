export type ArticleCategory =
  | "آموزش"
  | "تکنیک‌ها"
  | "آمادگی جسمانی"
  | "مسابقات"
  | "اخبار باشگاه"
  | "تاریخچه";

export interface Article {
  id: string;
  slug: string;
  title: string;
  description: string;
  image: string;
  category: ArticleCategory;
  author: string;
  date: string;
  readingTime: number;
  featured?: boolean;
}