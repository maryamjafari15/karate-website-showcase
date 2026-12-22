
import Image from "next/image";
import Link from "next/link";
import { useId } from "react";
import { ArrowUpLeft } from "lucide-react";

export interface Program {
  id: number;
  number: string;
  title: string;
  subtitle: string;
  description: string;
  image: string;
  level: string;
  age: string;
}

interface ProgramCardProps {
  program: Program;
}

export default function ProgramCard({
  program,
}: ProgramCardProps) {
  const maskId = useId();

  return (
    <article className="group relative h-[460px]">

 

      {/* Card Body */}
      <div
        style={{ clipPath: `url(#${maskId})` }}
        className="absolute inset-0 isolate overflow-hidden rounded-[28px] bg-[#292929]"
      >

        {/* Image */}
        <Image
          src={program.image}
          alt={program.title}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
        />

        {/* Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/35 to-black/5" />

        {/* Number */}
        <span className="absolute right-7 top-7 text-sm tracking-widest text-white/80">
          {program.number}
        </span>

        {/* Content */}
        <div className="absolute inset-x-0 bottom-0 p-7 text-white md:p-8">

          <span className="mb-3 block text-xs text-[#d3bd82]">
            {program.subtitle}
          </span>

          <h3 className="mb-4 text-2xl font-bold leading-relaxed md:text-[26px]">
            {program.title}
          </h3>

          <p className="mb-7 text-sm leading-8 text-white/70">
            {program.description}
          </p>

          <div className="flex items-center justify-between border-t border-white/25 pt-5 text-xs text-white/70">
            <span>{program.level}</span>
            <span>{program.age}</span>
          </div>

        </div>
      </div>

      {/* Floating Button */}
      <Link
  href="/programs"
  aria-label={`اطلاعات بیشتر درباره ${program.title}`}
  className="
    absolute right-3 top-3 z-10
    flex h-14 w-14
    items-center justify-center
    rounded-full
    bg-[#a38e56]
    text-white
    transition-all duration-300
    hover:bg-[#292929]
    group-hover:rotate-[-45deg]
  "
>
  <ArrowUpLeft
    size={23}
    strokeWidth={1.5}
  />
</Link>

    </article>
  );
}
