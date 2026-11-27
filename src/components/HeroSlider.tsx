"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Button from "@/components/Button";

export type Slide = {
  heading: string;
  sub: string;
  buttonLabel: string;
  buttonHref: string;
  image: string;
  alt: string;
  contentAlign?: "left" | "right";
};

const AUTOPLAY_MS = 4000;

export default function HeroSlider({ slides }: { slides: Slide[] }) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const timer = useRef<ReturnType<typeof setInterval> | null>(null);

  const go = (next: number) => {
    setIndex(((next % slides.length) + slides.length) % slides.length);
  };

  useEffect(() => {
    if (paused || slides.length < 2) return;

    timer.current = setInterval(() => {
      setIndex((i) => (i + 1) % slides.length);
    }, AUTOPLAY_MS);

    return () => {
      if (timer.current) clearInterval(timer.current);
    };
  }, [paused, slides.length]);

  return (
    <section
      className="relative isolate overflow-hidden bg-ink text-white"
      style={{ clipPath: "polygon(0 0, 100% 0, 100% 92%, 0 100%)" }}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
      aria-roledescription="carousel"
      aria-label="Featured services"
    >
      {slides.map((slide, i) => (
        <div
          key={slide.heading}
          className="transition-opacity duration-700 ease-in-out"
          style={{
            opacity: i === index ? 1 : 0,
            position: i === index ? "relative" : "absolute",
            inset: i === index ? undefined : 0,
            pointerEvents: i === index ? "auto" : "none",
          }}
          aria-hidden={i !== index}
          inert={i !== index}
        >
          <div className="relative">
            <Image
              src={slide.image}
              alt={slide.alt}
              width={1920}
              height={820}
              priority={i === 0}
              className="h-[520px] w-full object-cover object-top sm:h-[620px]"
            />
            <div className="absolute inset-0 bg-black/25" />
            <div className="absolute inset-0 flex items-center">
              <div
                className={`mx-auto flex w-full max-w-6xl px-6 ${
                  slide.contentAlign === "right" ? "justify-end" : "justify-start"
                }`}
              >
                <div
                  key={i === index ? `active-${i}` : `inactive-${i}`}
                  className={`max-w-xl ${i === index ? "animate-slide-content" : ""}`}
                >
                  <h2 className="font-[var(--font-numans)] text-4xl font-normal sm:text-5xl">
                    {slide.heading}
                  </h2>
                  <p className="mt-4 text-lg text-white/90">{slide.sub}</p>
                  <div className="mt-6">
                    <Button href={slide.buttonHref} variant="outline">
                      {slide.buttonLabel}
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      ))}

      {slides.length > 1 && (
        <>
          <button
            onClick={() => go(index - 1)}
            aria-label="Previous slide"
            className="absolute top-1/2 left-4 z-10 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full bg-black/30 text-white transition hover:bg-black/50"
          >
            <svg viewBox="0 0 24 24" fill="none" className="h-6 w-6">
              <path d="M15 5l-7 7 7 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
          <button
            onClick={() => go(index + 1)}
            aria-label="Next slide"
            className="absolute top-1/2 right-4 z-10 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full bg-black/30 text-white transition hover:bg-black/50"
          >
            <svg viewBox="0 0 24 24" fill="none" className="h-6 w-6">
              <path d="M9 5l7 7-7 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
        </>
      )}

      <div className="absolute bottom-6 left-1/2 z-10 flex -translate-x-1/2 gap-2">
        {slides.map((slide, i) => (
          <button
            key={slide.heading}
            onClick={() => go(i)}
            aria-label={`Show slide ${i + 1}: ${slide.heading}`}
            aria-current={i === index}
            className={`h-2.5 w-2.5 rounded-full transition ${
              i === index ? "bg-orange" : "bg-white/50 hover:bg-white/80"
            }`}
          />
        ))}
      </div>
    </section>
  );
}
