
import AboutSlider from "./components/AboutSlider";
import AboutContent from "./components/AboutContent";
import AboutStats from "./components/AboutStats";

export default function About() {
  return (
    <section
      id="about"
      dir="rtl"
      className="relative overflow-hidden bg-[#f7f5ef] py-24 md:py-32"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">

        {/* Main Content */}
        <div className="grid items-center gap-14 lg:grid-cols-2 lg:gap-20">

          {/* Text */}
          <div className="order-2 lg:order-1">
            <AboutContent />
          </div>

          {/* Single Image Slider */}
          <div className="order-1 lg:order-2">
            <AboutSlider />
          </div>

        </div>

        {/* Summary Information */}
        <AboutStats />

      </div>
    </section>
  );
}
