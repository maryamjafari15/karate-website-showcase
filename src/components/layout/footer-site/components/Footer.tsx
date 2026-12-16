
import Image from "next/image";

import FooterBrand from "./FooterBrand";
import FooterNavigation from "./FooterNavigation";
import FooterContact from "./FooterContact";
import FooterBottom from "./FooterBottom";

export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-[#171717] text-white">

      {/* Decorative background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(163,142,86,0.07),transparent_55%)]"
      />

      <div className="relative mx-auto max-w-7xl px-6 py-16 md:px-10 lg:py-20">

        {/* Main content */}
        <div className="grid grid-cols-1 gap-12 md:grid-cols-2 lg:grid-cols-12 lg:gap-10">

          <div className="lg:col-span-5">
            <FooterBrand />
          </div>

          <div className="lg:col-span-3">
            <FooterNavigation />
          </div>

          <div className="lg:col-span-3">
            <FooterContact />
          </div>

          {/* Japanese seal */}
          <div className="flex items-start justify-start lg:col-span-1 lg:justify-end">
            <Image
              src="/images/footer/japanese-seal.png"
              alt="Japanese brand seal"
              width={150}
              height={150}
              className="h-20 w-20 object-contain opacity-90 transition-transform duration-500 hover:rotate-6"
            />
          </div>

        </div>

        {/* Bottom */}
        <div className="mt-16">
          <FooterBottom />
        </div>

      </div>
    </footer>
  );
}
