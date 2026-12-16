
export interface AboutSlide {
  id: number;
  image: string;
  alt: string;
  caption: string;
}

export const aboutSlides: AboutSlide[] = [
  {
    id: 1,
    image: "/images/about/122.jpg",
    alt: "فضای داخلی باشگاه کاراته",
    caption: "فضایی برای یادگیری و پیشرفت",
  },
  {
    id: 2,
    image: "/images/about/123.jpg",
    alt: "تمرین هنرجویان",
    caption: "تمرین، تلاش و پشتکار",
  },
  {
    id: 3,
    image: "/images/about/124.jpg",
    alt: "تمرین گروهی کاراته",
    caption: "قدرت در کنار هم بودن",
  },
  {
    id: 4,
    image: "/images/about/125.jpg",
    alt: "محیط آموزشی باشگاه",
    caption: "مسیر رشد و تعالی",
  },
];
