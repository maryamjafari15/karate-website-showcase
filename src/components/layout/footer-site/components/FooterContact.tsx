
import Link from "next/link";
import { footerContact, footerSocials } from "../data/footerData";

export default function FooterContact() {
  return (
    <div>
      <h3 className="mb-7 text-sm font-bold text-[#c4a66a]">
        ارتباط با ما
      </h3>

      <ul className="space-y-5">
        {footerContact.map((item) => (
          <li key={item.label}>
            <span className="mb-2 block text-xs text-[#77716a]">
              {item.label}
            </span>

            {item.href ? (
              <Link
                href={item.href}
                className="text-sm text-[#d1ccc2] transition-colors duration-300 hover:text-[#c4a66a]"
              >
                {item.value}
              </Link>
            ) : (
              <span className="text-sm text-[#d1ccc2]">
                {item.value}
              </span>
            )}
          </li>
        ))}
      </ul>

      <div className="mt-7 flex gap-5">
        {footerSocials.map((social) => (
          <a
            key={social.label}
            href={social.href}
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs text-[#a38e56] transition-colors duration-300 hover:text-[#e0c58c]"
          >
            {social.label}
          </a>
        ))}
      </div>
    </div>
  );
}
