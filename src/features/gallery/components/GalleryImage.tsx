
import Image from "next/image";
import type { GalleryImageItem } from "../data/Gallery";

interface GalleryImageProps {
  image: GalleryImageItem;
}

export default function GalleryImage({
  image,
}: GalleryImageProps) {
  return (
    <div className="group relative h-[155px] w-[230px] shrink-0 overflow-hidden rounded-sm sm:h-[190px] sm:w-[290px] lg:h-[220px] lg:w-[340px]">
      <Image
        src={image.src}
        alt={image.alt}
        fill
        sizes="(max-width: 640px) 230px, (max-width: 1024px) 290px, 340px"
        className="object-cover transition-transform duration-700 ease-out group-hover:scale-110"
      />

      <div className="absolute inset-0 bg-black/0 transition-colors duration-500 group-hover:bg-black/10" />
    </div>
  );
}
