import Image from "next/image";
import { hasPublicMedia } from "@/lib/public-media";

export default function Media({ src, alt, sizes }: {
  src: string;
  alt: string;
  sizes: string;
}) {
  return hasPublicMedia(src) ? (
    <Image src={src} alt={alt} sizes={sizes} fill className="media-image" />
  ) : <span className="media-placeholder" aria-hidden="true" />;
}
