
"use client";

import Lightbox from "yet-another-react-lightbox";
import Zoom from "yet-another-react-lightbox/plugins/zoom";
import Counter from "yet-another-react-lightbox/plugins/counter";

import "yet-another-react-lightbox/styles.css";
import "yet-another-react-lightbox/plugins/counter.css";

import type { GalleryImage } from "../data/gallery";

interface GalleryLightboxProps {
  images: GalleryImage[];
  index: number;
  open: boolean;
  onClose: () => void;
}

export default function GalleryLightbox({
  images,
  index,
  open,
  onClose,
}: GalleryLightboxProps) {
  const slides = images.map((image) => ({
    src: image.src,
    alt: image.alt,
    title: image.title,
  }));

  return (
    <Lightbox
      open={open}
      close={onClose}
      index={index}
      slides={slides}
      plugins={[Zoom, Counter]}
      animation={{ fade: 300 }}
      controller={{
        closeOnBackdropClick: true,
      }}
      carousel={{
        finite: false,
      }}
    />
  );
}
