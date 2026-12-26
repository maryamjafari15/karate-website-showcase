interface ContactMapProps {
  embedUrl?: string;
}

export default function ContactMap({
  embedUrl,
}: ContactMapProps) {
  return (
    <div className="relative min-h-[280px] w-full flex-1 overflow-hidden rounded-[10px] border border-white/10 bg-dark-surface">
      {embedUrl ? (
        <iframe
          title="نقشه موقعیت مجموعه"
          src={embedUrl}
          className="absolute inset-0 h-full w-full border-0"
          loading="lazy"
          referrerPolicy="no-referrer"
        />
      ) : (
        <div className="absolute inset-0 flex items-center justify-center text-white/60">
          موقعیت مجموعه روی نقشه
        </div>
      )}
    </div>
  );
}