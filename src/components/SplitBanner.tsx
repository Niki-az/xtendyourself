"use client";

import Image from "next/image";
import { useId, type CSSProperties, type ReactNode } from "react";

export default function SplitBanner({
  image,
  alt,
  bgColor = "#ff5400",
  imagePosition = "top",
  minHeight = 520,
  reverse = false,
  className = "",
  priority = false,
  children,
}: {
  image: string;
  alt: string;
  bgColor?: string;
  imagePosition?: "top" | "center" | "bottom";
  minHeight?: number;
  reverse?: boolean;
  className?: string;
  priority?: boolean;
  children: ReactNode;
}) {
  const clipId = `split-banner-curve-${useId().replace(/[^a-zA-Z0-9]/g, "")}`;

  return (
    <section className={`relative overflow-hidden ${className}`} style={{ clipPath: `url(#${clipId})` }}>
      <svg width="0" height="0" className="absolute" aria-hidden="true">
        <defs>
          <clipPath id={clipId} clipPathUnits="objectBoundingBox">
            <path d="M0,0.035 Q0.5,0 1,0.035 L1,0.965 Q0.5,1 0,0.965 Z" />
          </clipPath>
        </defs>
      </svg>

      <div className="grid md:grid-cols-2">
        <div
          className={`relative h-72 md:h-auto md:min-h-[var(--split-min-h)] ${reverse ? "md:order-2" : ""}`}
          style={{ "--split-min-h": `${minHeight}px` } as CSSProperties}
        >
          <Image
            src={image}
            alt={alt}
            fill
            priority={priority}
            loading={priority ? undefined : "lazy"}
            className="object-cover"
            style={{ objectPosition: imagePosition }}
          />
        </div>
        <div
          className={`flex items-center px-8 py-14 text-white sm:px-14 ${reverse ? "md:order-1" : ""}`}
          style={{ backgroundColor: bgColor }}
        >
          <div className="w-full">{children}</div>
        </div>
      </div>
    </section>
  );
}
