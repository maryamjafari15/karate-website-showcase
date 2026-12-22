import Image from "next/image";
import type { Coach } from "../data/coaches";

interface CoachCardProps {
  coach: Coach;
}

export default function CoachCard({ coach }: CoachCardProps) {
  return (
    <article className="group relative overflow-hidden border  bg-dark-surface transition-all duration-300  hover:border-text-gold/100">

      {/* Image */}
      {/* Image Container */}
<div className="relative aspect-[3/4] overflow-hidden bg-dark-surface">

  <Image
    src={coach.image}
    alt={coach.name}
    fill
    sizes="(max-width: 640px) 85vw, (max-width: 1024px) 45vw, 25vw"
    className="object-cover grayscale transition-all duration-300 group-hover:scale-103 group-hover:grayscale-0"
  />

  {/* Image Overlay */}
  <div
    className="pointer-events-none absolute inset-0 z-10 bg-gradient-to-t from-black/95 via-transparent to-transparent"
  />

  {/* Red Accent */}
  <div className="absolute -right-10 top-16 z-20 h-28 w-28 rotate-45 bg-[var(--color-red)]/30 blur-2xl transition-all duration-500 group-hover:bg-[var(--color-red)]/70" />

  {/* Coach Information */}
  <div className="absolute inset-x-0 bottom-0 z-30 p-5 text-center">
    <h3 className="text-lg font-bold text-white">
      {coach.name}
    </h3>

    <p className="mt-2 text-xs text-text-gold">
      {coach.specialty}
    </p>

    <p className="mt-2 text-xs text-white/50">
      {coach.title}
    </p>
  </div>

</div>
    </article>
  );
}