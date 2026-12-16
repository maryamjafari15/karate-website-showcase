
import Link from "next/link";
import { footerNavigation } from "../data/footerData";

export default function FooterNavigation() {
  return (
    <div>
      <h3 className="mb-7 text-sm font-bold text-[#c4a66a]">
        دسترسی سریع
      </h3>

      <ul className="space-y-4">
        {footerNavigation.map((item) => (
          <li key={item.href}>
            <Link
              href={item.href}
              className="group inline-flex items-center gap-2 text-sm text-[#aaa39a] transition-colors duration-300 hover:text-[#c4a66a]"
            >
              <span className="h-px w-0 bg-[#a38e56] transition-all duration-300 group-hover:w-3" />

              {item.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
