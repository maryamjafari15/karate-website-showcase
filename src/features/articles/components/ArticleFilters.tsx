import { Search } from "lucide-react";

import { articleCategories } from "../data/articles";
import type { ArticleCategory } from "../types/article";

interface ArticleFiltersProps {
  category: ArticleCategory | "all";
  onCategoryChange: (value: ArticleCategory | "all") => void;
  search: string;
  onSearchChange: (value: string) => void;
}

export default function ArticleFilters({
  category,
  onCategoryChange,
  search,
  onSearchChange,
}: ArticleFiltersProps) {
  const categories = ["all", ...articleCategories] as const;

  return (
    <div className="mb-8 flex flex-col gap-5">
      <div className="relative w-full md:max-w-sm">
        <Search
          size={19}
          className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400"
        />

        <input
          type="search"
          value={search}
          onChange={(event) => onSearchChange(event.target.value)}
          placeholder="جست‌وجو در مقالات..."
          aria-label="جست‌وجو در مقالات"
          className="w-full rounded-[10px] border border-white/10 bg-dark-surface py-3 pl-4 pr-12 text-white outline-none transition-colors placeholder:text-gray-500 focus:border-text-gold"
        />
      </div>

      <div className="flex flex-wrap gap-2">
        {categories.map((item) => (
          <button
            key={item}
            type="button"
            aria-pressed={category === item}
            onClick={() => onCategoryChange(item)}
            className={`rounded-[10px] border px-4 py-2 text-sm transition-colors ${
              category === item
                ? "border-text-gold bg-text-gold text-black"
                : "border-white/10 bg-dark-surface text-gray-300 hover:border-text-gold hover:text-text-gold"
            }`}
          >
            {item === "all" ? "همه مقالات" : item}
          </button>
        ))}
      </div>
    </div>
  );
}