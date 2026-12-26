import {
  Phone,
  MessageCircle,
  Mail,
  MapPin,
} from "lucide-react";

const icons = {
  phone: Phone,
  whatsapp: MessageCircle,
  email: Mail,
  location: MapPin,
};

interface ContactInfoCardProps {
  type: keyof typeof icons;
  title: string;
  value: string;
  href?: string;
}

export default function ContactInfoCard({
  type,
  title,
  value,
  href,
}: ContactInfoCardProps) {
  const Icon = icons[type];

  const content = (
    <>
      <Icon
        size={30}
        strokeWidth={1.5}
        className="mb-2 text-text-gold"
      />

      <h3 className="font-semibold text-white">
        {title}
      </h3>

      <p className="text-sm leading-6 text-white/60">
        {value}
      </p>
    </>
  );

  const className =
  "flex min-h-[150px] flex-col items-center justify-center " +
  "rounded-[10px] border border-white/10 bg-dark-surface " +
  "p-4 text-center transition-colors duration-300 " +
  "hover:border-text-gold/50";

  return href ? (
    <a href={href} className={className}>
      {content}
    </a>
  ) : (
    <article className={className}>
      {content}
    </article>
  );
}