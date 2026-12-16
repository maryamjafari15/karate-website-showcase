
import { aboutStats } from "../data/aboutStats";

export default function AboutStats() {
  return (
    <div className="mt-16 grid grid-cols-1 gap-10 border-t border-[#ded8c9] pt-10 sm:grid-cols-3">
      {aboutStats.map((stat, index) => (
        <div
          key={stat.id}
          className="flex flex-col items-center gap-3 text-center"
        >
          <span className="font-serif text-4xl font-semibold text-[#b82f32]">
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
