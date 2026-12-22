
import { aboutStats } from "../data/aboutStats";

export default function AboutStats() {
  return (
    <div className="mt-12 grid w-full min-w-0 grid-cols-1 gap-8 border-t border-[#ded8c9] pt-8 sm:grid-cols-3 sm:gap-6">

      {aboutStats.map((stat) => (
        <div
          key={stat.id}
          className="flex min-w-0 flex-col items-center gap-3 text-center"
        >
          <span className="text-3xl font-semibold text-[#b82f32] sm:text-4xl">
            {stat.number}
          </span>

          <span className="text-sm font-semibold tracking-[0.15em] text-[#a38e56]">
            {stat.value}
          </span>

          <span className="text-sm text-[#77746c]">
            {stat.label}
          </span>
        </div>
      ))}

    </div>
  );
}
