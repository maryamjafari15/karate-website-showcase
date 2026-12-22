
import AboutSlider from "./components/AboutSlider";
import AboutContent from "./components/AboutContent";
import AboutStats from "./components/AboutStats";

export default function About() {
  return (
    <section
      id="about"
      dir="rtl"
      className="relative overflow-hidden bg-background py-20 md:py-32"
    >
      <div className="mx-auto w-full max-w-7xl px-5 md:px-12">

        {/* Main Content */}
        <div className="grid w-full min-w-0 grid-cols-1 items-center gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-20">

          {/* Text */}
          <div className="order-2 w-full min-w-0 lg:order-1">
            <AboutContent />
          </div>

          {/* Image Slider */}
          <div className="order-1 w-full min-w-0 lg:order-2">
            <AboutSlider />
          </div>

        </div>

        {/* Summary Information */}
        <div className="w-full min-w-0">
          <AboutStats />
        </div>

      </div>
    </section>
  );
}
