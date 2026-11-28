"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

type RoomImageSliderProps = {
  images: string[];
  roomName: string;
  interval?: number;
};

export default function RoomImageSlider({
  images,
  roomName,
  interval = 6000,
}: RoomImageSliderProps) {
  const [active, setActive] = useState(0);
  const [visible, setVisible] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const [paused, setPaused] = useState(false);
  const [expanded, setExpanded] = useState(false);
  const [failed, setFailed] = useState<string[]>([]);

  const container = useRef<HTMLDivElement>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const opener = useRef<HTMLElement | null>(null);
  const touchStart = useRef(0);

  const photographs = images.filter(
    (image) => !failed.includes(image)
  );

  const count = photographs.length;
  const current = count ? active % count : 0;

  useEffect(() => {
    const element = container.current;

    if (!element) return;

    const observer = new IntersectionObserver(
      ([entry]) => setVisible(entry.isIntersecting),
      { threshold: 0.3 }
    );

    observer.observe(element);

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (
      !visible ||
      document.hidden ||
      hovered ||
      focused ||
      paused ||
      expanded ||
      count < 2
    ) return;

    const motion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    );

    if (motion.matches) return;

    const timer = window.setInterval(() => {
      setActive((index) => (index + 1) % count);
    }, interval);

    return () => window.clearInterval(timer);
  }, [
    visible,
    hovered,
    focused,
    paused,
    expanded,
    active,
    count,
    interval,
  ]);

  useEffect(() => {
    function pauseWhenHidden() {
      setVisible((currentlyVisible) => currentlyVisible && !document.hidden);
    }
    document.addEventListener("visibilitychange", pauseWhenHidden);
    return () => document.removeEventListener("visibilitychange", pauseWhenHidden);
  }, []);

  useEffect(() => {
    if (!expanded) return;

    const previousOverflow =
      document.body.style.overflow;

    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow =
        previousOverflow;
    };
  }, [expanded]);

  function move(direction: number) {
    if (count < 2) return;

    setActive((index) =>
      ((index % count) + direction + count) % count
    );
  }

  function openGallery() {
    if (!count) return;

    opener.current =
      document.activeElement as HTMLElement;

    dialog.current?.showModal();
    setExpanded(true);
  }

  function closeGallery() {
    dialog.current?.close();
  }

  function handleClose() {
    setExpanded(false);
    opener.current?.focus();
  }

  function markFailed(image: string) {
    setFailed((previous) =>
      previous.includes(image)
        ? previous
        : [...previous, image]
    );
  }

  function handleSwipe(end: number) {
    const distance = touchStart.current - end;

    if (Math.abs(distance) > 45) {
      move(distance > 0 ? 1 : -1);
    }
  }

  return (
    <>
      <div
        ref={container}
        aria-label={`${roomName} photographs`}
        aria-roledescription="carousel"
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        onFocusCapture={() => setFocused(true)}
        onBlurCapture={(event) => {
          if (
            !event.currentTarget.contains(
              event.relatedTarget
            )
          ) {
            setFocused(false);
          }
        }}
        className="group/gallery relative isolate h-full w-full overflow-hidden bg-[#c7c3b6]"
      >
        {count > 0 ? (
          <>
            {/* Room photographs */}

            <div key={photographs[current]} className="absolute inset-0">
              <Image
                src={photographs[current]}
                alt={`${roomName} photograph ${current + 1}`}
                fill
                loading="lazy"
                sizes="(max-width: 639px) 90vw, (max-width: 1023px) 50vw, 33vw"
                quality={70}
                onError={() => markFailed(photographs[current])}
                className="object-cover object-center"
              />
            </div>

            {/* Click photograph to enlarge */}

            <button
              type="button"
              onClick={openGallery}
              aria-label={`View ${roomName} photographs`}
              className="absolute inset-0 z-10 w-full cursor-zoom-in"
            />

            {/* Minimal bottom overlay */}

            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-20 bg-linear-to-t from-black/35 to-transparent"
            />

            {/* Expand gallery */}

            <button
              type="button"
              onClick={openGallery}
              aria-label="Expand image gallery"
              className="absolute right-3 top-3 z-20 flex size-11 items-center justify-center rounded-full bg-black/25 text-white backdrop-blur-sm transition-colors hover:bg-black/60"
            >
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                aria-hidden="true"
              >
                <path d="M8 3H3V8M16 3H21V8M21 16V21H16M3 16V21H8" />
              </svg>
            </button>

            {count > 1 && (
              <>
                {/* Navigation arrows */}

                <button
                  type="button"
                  aria-label="Previous photograph"
                  onClick={() => move(-1)}
                  className="absolute left-2 top-1/2 z-20 flex size-11 -translate-y-1/2 items-center justify-center text-white drop-shadow-md transition-opacity duration-300 lg:opacity-0 lg:group-hover/gallery:opacity-100 lg:group-focus-within/gallery:opacity-100"
                >
                  <svg
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    aria-hidden="true"
                  >
                    <path d="M15 5L8 12L15 19" />
                  </svg>
                </button>

                <button
                  type="button"
                  aria-label="Next photograph"
                  onClick={() => move(1)}
                  className="absolute right-2 top-1/2 z-20 flex size-11 -translate-y-1/2 items-center justify-center text-white drop-shadow-md transition-opacity duration-300 lg:opacity-0 lg:group-hover/gallery:opacity-100 lg:group-focus-within/gallery:opacity-100"
                >
                  <svg
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    aria-hidden="true"
                  >
                    <path d="M9 5L16 12L9 19" />
                  </svg>
                </button>

                {/* Pause control */}

                <button
                  type="button"
                  onClick={() =>
                    setPaused((value) => !value)
                  }
                  aria-label={
                    paused
                      ? "Play slideshow"
                      : "Pause slideshow"
                  }
                  className="absolute left-3 top-3 z-20 flex size-11 items-center justify-center text-white drop-shadow-md transition-opacity lg:opacity-0 lg:group-hover/gallery:opacity-100 lg:group-focus-within/gallery:opacity-100"
                >
                  {paused ? "▶" : "Ⅱ"}
                </button>

                {/* Minimal pagination */}

                <div className="absolute inset-x-12 bottom-3 z-20 flex items-center justify-center gap-1">
                  {photographs.map((image, index) => (
                    <button
                      key={image}
                      type="button"
                      onClick={() => setActive(index)}
                      aria-label={`Photograph ${index + 1}`}
                      aria-current={current === index}
                      className="flex h-11 min-w-4 flex-1 items-center justify-center"
                    >
                      <span
                        className={`h-[2px] rounded-full transition-all duration-500 motion-reduce:transition-none ${
                          current === index
                            ? "w-full bg-white"
                            : "w-1/2 bg-white/50"
                        }`}
                      />
                    </button>
                  ))}
                </div>
              </>
            )}

            <span className="absolute bottom-3 right-3 z-20 text-xs font-light tabular-nums text-white">
              {current + 1}/{count}
            </span>
          </>
        ) : (
          <div className="absolute inset-0 flex items-center justify-center">
            <span className="font-serif text-xl text-black/50">
              {roomName}
            </span>
          </div>
        )}
      </div>

      {/* Full-screen photograph viewer */}

      <dialog
        ref={dialog}
        onClose={handleClose}
        aria-label={`${roomName} photograph gallery`}
        onKeyDown={(event) => {
          if (event.key === "ArrowLeft") {
            event.preventDefault();
            move(-1);
          }

          if (event.key === "ArrowRight") {
            event.preventDefault();
            move(1);
          }
        }}
        className="fixed inset-0 m-0 h-dvh max-h-none w-screen max-w-none overflow-y-auto border-0 bg-[#151515] p-0 text-white backdrop:bg-black"
      >
        {expanded && (
          <div className="flex min-h-dvh flex-col motion-safe:animate-[roomGalleryEntrance_350ms_ease-out_both]">

            <header className="flex items-center justify-between gap-4 px-5 py-5 md:px-10">

              <div>
                <h2 className="font-serif text-2xl font-normal md:text-4xl">
                  {roomName}
                </h2>

                <p className="mt-2 text-xs tracking-widest text-white/60">
                  {count ? current + 1 : 0} / {count}
                </p>
              </div>

              <button
                type="button"
                onClick={closeGallery}
                aria-label="Close gallery"
                className="flex size-12 shrink-0 items-center justify-center rounded-full border border-white/30 text-3xl font-light transition-colors hover:bg-white/10"
              >
                ×
              </button>

            </header>

            {count > 0 ? (
              <>
                <div
                  onTouchStart={(event) => {
                    touchStart.current =
                      event.touches[0].clientX;
                  }}
                  onTouchEnd={(event) => {
                    handleSwipe(
                      event.changedTouches[0].clientX
                    );
                  }}
                  className="relative min-h-[300px] flex-1 touch-pan-y md:min-h-[480px]"
                >
                  <Image
                    key={photographs[current]}
                    src={photographs[current]}
                    alt={`${roomName} photograph ${current + 1}`}
                    fill
                    sizes="100vw"
                    quality={80}
                    onError={() =>
                      markFailed(photographs[current])
                    }
                    className="object-contain motion-safe:animate-[roomGalleryEntrance_400ms_ease-out_both]"
                  />

                  {count > 1 && (
                    <>
                      <button
                        type="button"
                        onClick={() => move(-1)}
                        aria-label="Previous photograph"
                        className="absolute left-4 top-1/2 flex size-12 -translate-y-1/2 items-center justify-center rounded-full bg-black/40 text-3xl text-white"
                      >
                        ‹
                      </button>

                      <button
                        type="button"
                        onClick={() => move(1)}
                        aria-label="Next photograph"
                        className="absolute right-4 top-1/2 flex size-12 -translate-y-1/2 items-center justify-center rounded-full bg-black/40 text-3xl text-white"
                      >
                        ›
                      </button>
                    </>
                  )}
                </div>

                <div className="flex justify-start gap-3 overflow-x-auto px-5 py-6 md:justify-center">

                  {photographs.map((image, index) => (
                    <button
                      key={image}
                      type="button"
                      onClick={() => setActive(index)}
                      aria-label={`Select photograph ${index + 1}`}
                      aria-current={current === index}
                      className={`relative aspect-[4/3] w-20 shrink-0 overflow-hidden border transition-opacity md:w-28 ${
                        current === index
                          ? "border-white opacity-100"
                          : "border-transparent opacity-50 hover:opacity-80"
                      }`}
                    >
                      <Image
                        src={image}
                        alt=""
                        fill
                        sizes="112px"
                        quality={45}
                        className="object-cover"
                      />
                    </button>
                  ))}

                </div>
              </>
            ) : (
              <p className="flex flex-1 items-center justify-center p-8">
                Photographs are currently unavailable.
              </p>
            )}

          </div>
        )}
      </dialog>

      <style>{`
        @keyframes roomGalleryEntrance {
          from {
            opacity: 0;
          }
          to {
            opacity: 1;
          }
        }
      `}</style>
    </>
  );
}
