import CoachCard from "./CoachCard";
import { coaches } from "../data/coaches";

export default function CoachesGrid() {
  return (
    <section
      id="coaching-team"
      dir="rtl"
      className="relative overflow-hidden bg-dark-background py-20 md:py-28"
    >
      {/* Decorative Accent */}
      <div className="pointer-events-none absolute -right-20 top-20 h-64 w-64 rounded-full bg-[var(--color-red)]/10 blur-[100px]" />

      <div className="relative mx-auto w-[90%] max-w-7xl">

        {/* Section Heading */}
        <div className="mb-14 text-center">
          <span className="text-xs font-semibold tracking-[0.35em] text-text-gold">
            COACHING TEAM
          </span>

          <h2 className="mt-4 text-3xl font-black text-white md:text-4xl">
            تیم مربیان
          </h2>

          <div className="mx-auto mt-6 h-[2px] w-16 bg-text-gold" />
        </div>

        {/* Coaches */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {coaches.map((coach) => (
            <CoachCard key={coach.id} coach={coach} />
          ))}
        </div>
      </div>
    </section>
  );
}