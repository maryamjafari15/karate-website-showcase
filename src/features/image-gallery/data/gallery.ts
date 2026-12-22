
export type GalleryCategory =
  | "all"
  | "training"
  | "competitions"
  | "achievements"
  | "events";

export interface GalleryImage {
  id: number;
  src: string;
  alt: string;
  title: string;
  category: Exclude<GalleryCategory, "all">;
}

export const categories: {
  label: string;
  value: GalleryCategory;
}[] = [
  { label: "همه تصاویر", value: "all" },
  { label: "تمرینات", value: "training" },
  { label: "مسابقات", value: "competitions" },
  { label: "افتخارات", value: "achievements" },
  { label: "مراسم", value: "events" },
];

export const galleryImages: GalleryImage[] = [
  {
    id: 1,
    src: "/images/gallery/122.jpg",
    alt: "تمرین هنرجویان کاراته",
    title: "تمرینات گروهی",
    category: "training",
  },
  {
    id: 2,
    src: "/images/gallery/122.jpg",
    alt: "مسابقه کاراته",
    title: "مسابقات قهرمانی",
    category: "competitions",
  },
  {
    id: 3,
    src: "/images/gallery/122.jpg",
    alt: "مراسم اهدای مدال",
    title: "افتخارآفرینی هنرجویان",
    category: "achievements",
  },
  {
    id: 4,
    src: "/images/gallery/122.jpg",
    alt: "تمرین تکنیک‌های کاراته",
    title: "آموزش تکنیک",
    category: "training",
  },
  {
    id: 5,
    src: "/images/gallery/122.jpg",
    alt: "مراسم باشگاه کاراته",
    title: "مراسم باشگاه",
    category: "events",
  },
  {
    id: 6,
    src: "/images/gallery/122.jpg",
    alt: "رقابت هنرجویان",
    title: "رقابت در مسابقات",
    category: "competitions",
  },
  {
    id: 7,
    src: "/images/gallery/122.jpg",
    alt: "تمرین گروهی کاراته",
    title: "تمرینات تخصصی",
    category: "training",
  },
  {
    id: 8,
    src: "/images/gallery/122.jpg",
    alt: "قهرمانی هنرجویان",
    title: "لحظه قهرمانی",
    category: "achievements",
  },
];
