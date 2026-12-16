
export default function FooterBottom() {
  return (
    <div className="flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-6 sm:flex-row">
      <p className="text-xs text-[#77716a]">
        © {new Date().getFullYear()} Karate Dojo. All Rights Reserved.
      </p>

      <div className="flex items-center gap-4 text-[10px] tracking-[2px] text-[#a38e56]">
        <span>DISCIPLINE</span>
        <span className="text-[#b82f32]">✦</span>
        <span>RESPECT</span>
        <span className="text-[#b82f32]">✦</span>
        <span>HONOR</span>
      </div>
    </div>
  );
}
