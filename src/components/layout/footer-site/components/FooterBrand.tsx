
import Image from "next/image";

export default function FooterBrand() {
  return (
    <div className="max-w-sm">
      <div className="mb-6 flex items-center gap-3">
        <h2 className="text-xl font-bold tracking-wider text-[#c4a66a]">
          KARATE DO
        </h2>

        <span className="text-sm text-[#a38e56]">
          空手道
        </span>
      </div>

      <h3 className="mb-4 text-xl font-bold leading-relaxed text-[#f1eadd]">
        قدرت در انضباط است.
      </h3>

      <p className="text-sm leading-8 text-[#aaa39a]">
        مسیر کاراته، مسیری برای ساختن جسم، ذهن و شخصیت است.
        ما باور داریم که قدرت واقعی از درون انسان آغاز می‌شود.
      </p>

      <div className="mt-7 flex items-center gap-3">
        <span className="h-px w-10 bg-[#a38e56]" />

        <span className="text-[10px] tracking-[3px] text-[#a38e56]">
          DISCIPLINE · RESPECT · HONOR
        </span>
      </div>
    </div>
  );
}
