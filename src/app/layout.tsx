
import type { Metadata } from "next";
import { Vazirmatn } from "next/font/google";
import "./globals.css";

import SiteHeader from "@/components/layout/header-site/site-header";
import Footer from "@/components/layout/footer-site/components/Footer";

const vazirmatn = Vazirmatn({
  subsets: ["arabic", "latin"],
  variable: "--font-vazirmatn",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "باشگاه کاراته",
    template: "%s | باشگاه کاراته",
  },
  description:
    "آموزش تخصصی کاراته، تقویت جسم و ذهن و پرورش انضباط فردی",
};

export default function RootLayout({
  children,
}: LayoutProps<"/">) {
  return (
    <html
      lang="fa-IR"
      dir="rtl"
      className={vazirmatn.variable}
    >
      <body className="min-h-screen flex flex-col antialiased">
        <SiteHeader />

        {children}

        <Footer />
      </body>
    </html>
  );
}
