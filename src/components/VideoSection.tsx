"use client";

import { useState } from "react";
import Image from "next/image";
import PatternDivider from "@/components/PatternDivider";

const VIDEO_ID = "mpka57Jtwag";
const VIDEO_TITLE = "Xtend Yourself Hair Salon | Cave Creek, AZ";

export default function VideoSection() {
  const [loaded, setLoaded] = useState(false);

  return (
    <PatternDivider topColor="#ffffff" bottomColor="#006b69" height="auto" className="py-20">
      <div className="mx-auto max-w-3xl px-6">
        <div className="relative aspect-video overflow-hidden rounded-md shadow-xl">
          {loaded ? (
            <iframe
              className="absolute inset-0 h-full w-full"
              src={`https://www.youtube-nocookie.com/embed/${VIDEO_ID}?autoplay=1`}
              title={VIDEO_TITLE}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          ) : (
            <button
              onClick={() => setLoaded(true)}
              className="group absolute inset-0 h-full w-full cursor-pointer"
              aria-label={`Play video: ${VIDEO_TITLE}`}
            >
              <Image
                src={`https://i.ytimg.com/vi/${VIDEO_ID}/hqdefault.jpg`}
                alt={`Video thumbnail: ${VIDEO_TITLE}`}
                fill
                loading="lazy"
                className="object-cover"
              />
              <span className="absolute inset-0 bg-black/20 transition group-hover:bg-black/10" />
              <span className="absolute inset-0 flex items-center justify-center">
                <span className="flex h-16 w-16 items-center justify-center rounded-full bg-coral/90 shadow-lg transition group-hover:scale-110">
                  <svg viewBox="0 0 24 24" fill="white" className="ml-1 h-7 w-7">
                    <path d="M8 5v14l11-7z" />
                  </svg>
                </span>
              </span>
              <span className="absolute bottom-0 left-0 w-full bg-black/60 px-4 py-2 text-left text-sm font-semibold text-white">
                {VIDEO_TITLE}
              </span>
            </button>
          )}
        </div>
      </div>
    </PatternDivider>
  );
}
