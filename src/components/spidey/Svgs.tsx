import type { ImgHTMLAttributes } from "react";
import { spideyArt } from "@/data/content";

type ImgProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "alt"> & {
  alt?: string;
};

/** High-resolution Spider-Man portrait mask layer from reference assets. */
export function SpiderMask({ className = "", alt = "", ...props }: ImgProps) {
  return (
    <img
      src={spideyArt.mask}
      alt={alt}
      aria-hidden={alt === ""}
      decoding="async"
      className={className}
      {...props}
    />
  );
}

/** Stylized Spider-Man badge / emblem from reference assets. */
export function SpideyBadge({ className = "", alt = "", ...props }: ImgProps) {
  return (
    <img
      src={spideyArt.badge}
      alt={alt}
      aria-hidden={alt === ""}
      decoding="async"
      className={className}
      {...props}
    />
  );
}

/** Detailed ink-drawn spider web from reference assets. */
export function RadialWeb({ className = "", alt = "", ...props }: ImgProps) {
  return (
    <img
      src={spideyArt.web}
      alt={alt}
      aria-hidden={alt === ""}
      decoding="async"
      className={`mix-blend-multiply select-none ${className}`}
      {...props}
    />
  );
}

/** Corner web artwork using the reference hand-drawn web PNG. */
export function WebCorner({ className = "", alt = "", ...props }: ImgProps) {
  return (
    <img
      src={spideyArt.web}
      alt={alt}
      aria-hidden={alt === ""}
      decoding="async"
      className={`select-none ${className}`}
      {...props}
    />
  );
}

/** Small web icon for marquee / UI accents. */
export function WebIcon({ className = "", alt = "", ...props }: ImgProps) {
  return (
    <img
      src={spideyArt.web}
      alt={alt}
      aria-hidden={alt === ""}
      decoding="async"
      className={`select-none object-contain ${className}`}
      {...props}
    />
  );
}

export type Pose = "hang" | "crossed" | "crouch" | "swing" | "stand";

/** Renders the reference Spider-Man pose PNGs. */
export function HeroPose({ pose, className = "", alt = "", ...props }: ImgProps & { pose: Pose }) {
  const src =
    pose === "hang" || pose === "swing"
      ? spideyArt.hang
      : pose === "stand" || pose === "crossed" || pose === "crouch"
        ? spideyArt.stand
        : spideyArt.stand;

  return (
    <img
      src={src}
      alt={alt}
      aria-hidden={alt === ""}
      decoding="async"
      className={`select-none object-contain ${className}`}
      {...props}
    />
  );
}
