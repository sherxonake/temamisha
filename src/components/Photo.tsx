"use client";

import Image from "next/image";

/**
 * Photo with a dark fallback: the wrapper carries the background, so a missing
 * file simply shows the charcoal block. Parent must size it via className.
 */
export function Photo({
  src,
  alt = "",
  className = "",
  sizes = "(min-width: 1024px) 33vw, 50vw",
  priority = false,
}: {
  src: string;
  alt?: string;
  className?: string;
  sizes?: string;
  priority?: boolean;
}) {
  return (
    <div
      role={alt ? "img" : undefined}
      aria-label={alt || undefined}
      className={`relative overflow-hidden rounded-[3px] border border-line bg-[#1d2124] ${className}`}
    >
      <Image
        src={src}
        alt=""
        fill
        sizes={sizes}
        priority={priority}
        unoptimized
        className="object-cover"
        onError={(e) => {
          e.currentTarget.style.visibility = "hidden";
        }}
        ref={(el) => {
          if (el && el.complete && el.naturalWidth === 0) el.style.visibility = "hidden";
        }}
      />
    </div>
  );
}
