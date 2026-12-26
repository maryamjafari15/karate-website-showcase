interface VideoBackgroundProps {
  src: string;
  poster?: string;
}

export default function VideoBackground({
  src,
  poster,
}: VideoBackgroundProps) {
  return (
    <video
      autoPlay
      muted
      loop
      playsInline
      preload="metadata"
      poster={poster}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full object-contain"
    >
      <source src={src} type="video/mp4" />
    </video>
  );
}