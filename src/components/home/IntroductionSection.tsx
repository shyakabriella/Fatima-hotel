"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

const photographs = [
  "/fat5.jpg",
  "/fat6.jpg",
  "/fat7.jpg",
  "/fat8.jpg",
];

export default function IntroductionSection() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);

  useEffect(() => {
    if (paused || hovered || focused) return;

    const motion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    );

    if (motion.matches) return;

    const timer = window.setInterval(() => {
      setActive((current) =>
        (current + 1) % photographs.length
      );
    }, 6000);

    return () => window.clearInterval(timer);
  }, [paused, hovered, focused, active]);

  return (
    <section
      id="about"
      aria-labelledby="introduction-heading"
      className="w-full overflow-hidden bg-[#dedacf]"
    >
      <div className="mx-auto grid max-w-[1920px] grid-cols-1 items-center gap-10 px-6 py-14 md:px-10 lg:grid-cols-2 lg:gap-20 lg:py-24 xl:px-[50px]">

        {/* Hotel introduction */}

        <div className="flex flex-col justify-center">

          <span className="mb-7 text-xs font-medium uppercase tracking-[0.24em] text-brand-primary md:text-sm">
            Welcome to Fatima
          </span>

          <h2
            id="introduction-heading"
            className="font-serif text-[clamp(2.6rem,5vw,5.5rem)] font-normal leading-[1.08] tracking-[-0.035em] text-[#171717]"
          >
            Where comfort meets genuine hospitality
          </h2>

          <div className="mt-8 max-w-[720px] space-y-7 text-[clamp(1rem,1.35vw,1.5rem)] leading-[1.8] text-[#222222]">

            <p>
              At Fatima Hotel, every stay is an invitation
              to relax, reconnect and enjoy the warmth of
              genuine hospitality. We believe that a memorable
              experience begins with thoughtful service,
              welcoming spaces and attention to the little
              details that make you feel at home.
            </p>

            <p>
              Whether you are travelling for business or
              leisure, discover a welcoming space where
              every moment matters and every guest is valued.
            </p>

          </div>

        </div>

        {/* Animated hotel photographs */}

        <div
          aria-label="Fatima Hotel photographs"
          aria-roledescription="carousel"
          onMouseEnter={() => setHovered(true)}
          onMouseLeave={() => setHovered(false)}
          onFocusCapture={() => setFocused(true)}
          onBlurCapture={(event) => {
            if (!event.currentTarget.contains(event.relatedTarget)) {
              setFocused(false);
            }
          }}
          className="relative isolate aspect-[4/3] w-full overflow-hidden bg-[#c7c3b6]"
        >

          <div key={photographs[active]} className="fatima-intro-slide is-active absolute inset-0">
            <Image
              src={photographs[active]}
              alt={`Fatima Hotel photograph ${active + 5}`}
              fill
              sizes="(max-width: 1023px) 100vw, 50vw"
              quality={65}
              className="fatima-intro-photo object-cover object-center"
            />
          </div>

          {/* Bottom gradient */}

          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-24 bg-linear-to-t from-black/30 to-transparent"
          />

          {/* Slide indicators */}

          <div className="absolute inset-x-0 bottom-4 z-20 flex items-center justify-center gap-1">

            {photographs.map((photo, index) => (
              <button
                key={photo}
                type="button"
                aria-label={`Show photograph ${index + 1}`}
                aria-current={active === index}
                onClick={() => setActive(index)}
                className="flex h-11 w-11 items-center justify-center"
              >
                <span
                  className={`h-[3px] rounded-full transition-all duration-500 ${
                    active === index
                      ? "w-9 bg-white"
                      : "w-4 bg-white/50"
                  }`}
                />
              </button>
            ))}

          </div>

          {/* Pause and play control */}

          <button
            type="button"
            aria-label={paused ? "Play slideshow" : "Pause slideshow"}
            onClick={() => setPaused((current) => !current)}
            className="absolute bottom-4 right-4 z-20 flex size-11 items-center justify-center rounded-full border border-white/60 bg-black/15 text-white transition-colors hover:bg-black/40"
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

        </div>

      </div>

      <style>{`
        .fatima-intro-slide {
          opacity: 0;
          transition: opacity 1800ms ease-in-out;
        }

        .fatima-intro-slide.is-active {
          opacity: 1;
        }

        .fatima-intro-photo {
          transform: scale(1);
          transition: transform 8500ms ease-out;
        }

        .fatima-intro-slide.is-active .fatima-intro-photo {
          transform: scale(1.045);
        }

        @media (prefers-reduced-motion: reduce) {
          .fatima-intro-slide,
          .fatima-intro-photo {
            transition: none;
            transform: none !important;
          }
        }
      `}</style>

    </section>
  );
}
