
import GalleryImage from "./GalleryImage";
import type { GalleryImageItem } from "../data/Gallery";
import styles from "./GalleryMarquee.module.css";

interface GalleryMarqueeProps {
  images: GalleryImageItem[];
  direction: "left" | "right";
  duration?: number;
}

export default function GalleryMarquee({
  images,
  direction,
  duration = 45,
}: GalleryMarqueeProps) {
  if (images.length === 0) return null;

  return (
    <div dir="ltr" className={styles.marquee}>
      <div
        className={`${styles.track} ${
          direction === "left" ? styles.left : styles.right
        }`}
        style={{ animationDuration: `${duration}s` }}
      >
        {[0, 1].map((group) => (
          <div
            key={group}
            className={styles.group}
            aria-hidden={group === 1}
          >
            {images.map((image) => (
              <GalleryImage
                key={`${group}-${image.id}`}
                image={image}
              />
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
