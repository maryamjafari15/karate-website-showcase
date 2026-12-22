
import {
  categories,
  type GalleryCategory,
} from "../data/gallery";

interface GalleryFiltersProps {
  activeCategory: GalleryCategory;
  onChange: (category: GalleryCategory) => void;
}

export default function GalleryFilters({
  activeCategory,
  onChange,
}: GalleryFiltersProps) {
  return (
    <div
      dir="rtl"
      className="flex flex-wrap justify-center gap-3"
    >
      {categories.map((category) => {
        const isActive = activeCategory === category.value;

        return (
          <button
            key={category.value}
            onClick={() => onChange(category.value)}
            className={`
              border px-5 py-3 text-xs transition-all duration-300 rounded-[10px]
              ${
                isActive
                  ? "border-text-gold bg-text-gold text-dark-background"
                  : "border-white/10 bg-dark-surface text-white/60 hover:border-text-gold/60 hover:text-text-gold"
              }
            `}
          >
            {category.label}
          </button>
        );
      })}
    </div>
  );
}
