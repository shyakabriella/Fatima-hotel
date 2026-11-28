"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

const slides = [
  "/fat.jpeg",
  "/fat1.jpg",
  "/fat2.jpg",
  "/fat3.jpg",
  "/fat4.jpg",
];

const slideDuration = 5000;

type HeroSectionProps = {
  hasVideo?: boolean;
  hasPoster?: boolean;
};

export default function HeroSection() {
  const [active, setActive] = useState(0);
  const [hovered, setHovered] = useState(false);
  const [paused, setPaused] = useState(false);
  const [focused, setFocused] = useState(false);

  useEffect(() => {
    if (hovered || paused || focused) return;

    const motion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    );

    if (motion.matches) return;

    const timer = window.setInterval(() => {
      setActive((current) =>
        (current + 1) % slides.length
      );
    }, slideDuration);

    return () => window.clearInterval(timer);
  }, [active, hovered, paused, focused]);

  function previousSlide() {
    setActive((current) =>
      (current - 1 + slides.length) % slides.length
    );
  }

  function nextSlide() {
    setActive((current) =>
      (current + 1) % slides.length
    );
  }

  return (
    <section
      aria-label="Discover Fatima Hotel"
      aria-roledescription="carousel"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onFocusCapture={() => setFocused(true)}
      onBlurCapture={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) {
          setFocused(false);
        }
      }}
      className="fatima-hero relative isolate h-[52svh] min-h-[340px] w-full overflow-hidden bg-[#343c32] sm:h-[60svh] lg:h-[72svh]"
    >
      <h1 className="sr-only">
        Welcome to Fatima Hotel
      </h1>

      <div key={slides[active]} className="fatima-slide is-active absolute inset-0">
        <Image
          src={slides[active]}
          alt={`Fatima Hotel photograph ${active + 1}`}
          fill
          preload={active === 0}
          loading={active === 0 ? undefined : "lazy"}
          sizes="100vw"
          quality={65}
          className="fatima-slide-image object-cover object-center"
        />
      </div>

      {/* Subtle overlay for navigation visibility */}

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-10 bg-black/5"
      />

      {/* Previous slide */}

      <button
        type="button"
        aria-label="Previous photograph"
        onClick={previousSlide}
        className="absolute left-4 top-1/2 z-20 flex size-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/60 bg-black/15 text-white transition-colors hover:bg-black/40 md:left-8 md:size-14"
      >
        <svg
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M15 5L8 12L15 19"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </button>

      {/* Next slide */}

      <button
        type="button"
        aria-label="Next photograph"
        onClick={nextSlide}
        className="absolute right-4 top-1/2 z-20 flex size-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/60 bg-black/15 text-white transition-colors hover:bg-black/40 md:right-8 md:size-14"
      >
        <svg
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M9 5L16 12L9 19"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </button>

      {/* Slide indicators */}

      <div className="absolute inset-x-0 bottom-5 z-20 flex items-center justify-center gap-1 md:bottom-8">

        {slides.map((image, index) => (
          <button
            key={image}
            type="button"
            aria-label={`Show photograph ${index + 1}`}
            aria-current={active === index}
            onClick={() => setActive(index)}
            className="flex h-11 min-w-11 items-center justify-center"
          >
            <span
              className={`h-[3px] rounded-full transition-all duration-500 ${
                active === index
                  ? "w-10 bg-white"
                  : "w-5 bg-white/50"
              }`}
            />
          </button>
        ))}

      </div>

      {/* Pause and play */}

      <button
        type="button"
        aria-label={paused ? "Play slideshow" : "Pause slideshow"}
        onClick={() => setPaused((current) => !current)}
        className="absolute bottom-5 right-4 z-20 flex size-11 items-center justify-center rounded-full border border-white/50 bg-black/15 text-white md:bottom-8 md:right-8"
      >
        {paused ? (
          <svg
            width="14"
            height="14"
            viewBox="0 0 14 14"
            fill="currentColor"
            aria-hidden="true"
          >
            <path d="M3 1L13 7L3 13Z" />
          </svg>
        ) : (
          <svg
            width="14"
            height="14"
            viewBox="0 0 14 14"
            fill="currentColor"
            aria-hidden="true"
          >
            <rect x="3" y="1" width="3" height="12" />
            <rect x="9" y="1" width="3" height="12" />
          </svg>
        )}
      </button>

      <style>{`
        .fatima-slide {
          opacity: 0;
          transition: opacity 1500ms ease-in-out;
        }

        .fatima-slide.is-active {
          opacity: 1;
        }

        .fatima-slide-image {
          transform: scale(1);
          transition: transform 7000ms ease-out;
        }

        .fatima-slide.is-active .fatima-slide-image {
          transform: scale(1.055);
        }

        @media (prefers-reduced-motion: reduce) {
          .fatima-slide,
          .fatima-slide-image {
            transition: none;
            transform: none !important;
          }
        }
      `}</style>
    </section>
  );
}
