"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { rooms } from "@/data/rooms";

const photographs = rooms.flatMap((room) =>
  room.images.map((image) => ({
    image,
    roomId: room.id,
    roomName: room.name,
  }))
);

const totalRooms = rooms.reduce(
  (total, room) => total + room.quantity,
  0
);

export default function DiscoverRoomsGallery() {
  const [preview, setPreview] = useState(0);
  const [category, setCategory] = useState("all");
  const [active, setActive] = useState(0);
  const [opened, setOpened] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [visible, setVisible] = useState(false);
  const [hovered, setHovered] = useState(false);

  const card = useRef<HTMLDivElement>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const closeButton = useRef<HTMLButtonElement>(null);
  const touchStart = useRef(0);

  const filtered =
    category === "all"
      ? photographs
      : photographs.filter(
          (photo) => photo.roomId === category
        );

  const count = filtered.length;
  const current = count ? active % count : 0;
  const photo = filtered[current];

  useEffect(() => {
    const element = card.current;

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
      hovered ||
      opened ||
      photographs.length < 2
    ) return;

    if (
      window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches
    ) return;

    const timer = window.setInterval(() => {
      setPreview(
        (index) => (index + 1) % photographs.length
      );
    }, 6000);

    return () => window.clearInterval(timer);
  }, [visible, hovered, opened]);

  useEffect(() => {
    if (!opened || !playing || count < 2) return;

    if (
      window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches
    ) return;

    const timer = window.setInterval(() => {
      setActive((index) => (index + 1) % count);
    }, 5000);

    return () => window.clearInterval(timer);
  }, [opened, playing, count]);

  useEffect(() => {
    if (!opened) return;

    const previousOverflow =
      document.body.style.overflow;

    document.body.style.overflow = "hidden";

    closeButton.current?.focus();

    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [opened]);

  function move(direction: number) {
    if (!count) return;

    setActive(
      (index) => (index + direction + count) % count
    );
  }

  function selectCategory(value: string) {
    setCategory(value);
    setActive(0);
  }

  function openGallery() {
    setCategory("all");
    setActive(preview);
    setPlaying(false);

    dialog.current?.showModal();
    setOpened(true);
  }

  function closeGallery() {
    dialog.current?.close();
  }

  function handleClose() {
    setOpened(false);
    setPlaying(false);
    trigger.current?.focus();
  }

  const previewPhoto = photographs[preview];

  const previousPhoto =
    photographs[
      (preview - 1 + photographs.length) %
        photographs.length
    ];

  return (
    <>
      {/* Discover Fatima room card */}

      <article
        id="accommodation"
        className="group relative isolate aspect-[1.88/1] min-h-[230px] overflow-hidden bg-[#34372c]"
      >
        <div
          ref={card}
          onMouseEnter={() => setHovered(true)}
          onMouseLeave={() => setHovered(false)}
          className="absolute inset-0"
        >
          {previousPhoto && (
            <Image
              src={previousPhoto.image}
              alt=""
              fill
              unoptimized
              sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 33vw"
              className="object-cover"
            />
          )}

          {previewPhoto && (
            <Image
              key={previewPhoto.image + preview}
              src={previewPhoto.image}
              alt={previewPhoto.roomName}
              fill
              unoptimized
              sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 33vw"
              className="object-cover motion-safe:animate-[discoverPhotoFade_1400ms_ease-in-out_both]"
            />
          )}

          <div
            aria-hidden="true"
            className="absolute inset-0 bg-linear-to-t from-black/85 via-black/15 to-transparent"
          />

          <button
            ref={trigger}
            type="button"
            onClick={openGallery}
            aria-label="Explore all Fatima rooms and suites"
            className="absolute inset-0 z-10 flex w-full flex-col justify-end p-6 text-left text-white focus-visible:outline-2 focus-visible:outline-offset-[-4px] focus-visible:outline-white xl:p-8"
          >
            <span className="absolute right-5 top-5 flex size-11 items-center justify-center rounded-full border border-white/60 bg-black/20 transition-colors group-hover:bg-white group-hover:text-black">
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                aria-hidden="true"
              >
                <path d="M8 3H3V8M16 3H21V8M21 16V21H16M3 16V21H8" />
              </svg>
            </span>

            <span className="font-serif text-[clamp(1.7rem,2.4vw,2.4rem)]">
              Rooms & Suites
            </span>

            <span className="mt-2 text-sm leading-relaxed md:text-base xl:text-lg">
              Comfortable spaces for restful moments.
            </span>

            <span className="mt-4 flex items-center gap-3 text-xs uppercase tracking-[0.15em]">
              Explore all rooms
              <span className="text-lg transition-transform motion-safe:group-hover:translate-x-2">
                →
              </span>
            </span>
          </button>
        </div>
      </article>

      {/* Full-screen accommodation gallery */}

      <dialog
        ref={dialog}
        onClose={handleClose}
        aria-label="Fatima rooms and suites gallery"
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
        className="fixed inset-0 m-0 h-dvh max-h-none w-screen max-w-none overflow-y-auto border-0 bg-[#171914] p-0 text-[#f2eee4] backdrop:bg-black"
      >
        {opened && (
          <div className="mx-auto flex min-h-dvh max-w-[1920px] flex-col px-4 py-5 motion-safe:animate-[discoverPhotoFade_350ms_ease-out_both] md:px-10">

            <header className="flex items-center justify-between gap-5">
              <div>
                <p className="text-xs uppercase tracking-[0.2em] text-[#dedacf]/70">
                  Discover Fatima
                </p>

                <h2 className="mt-3 font-serif text-3xl md:text-5xl">
                  Rooms & Suites
                </h2>

                <p className="mt-3 text-sm text-[#dedacf]/80 md:text-base">
                  {totalRooms} guest rooms and suites · {rooms.length} categories
                </p>
              </div>

              <button
                ref={closeButton}
                type="button"
                onClick={closeGallery}
                aria-label="Close room gallery"
                className="flex size-12 shrink-0 items-center justify-center rounded-full border border-white/40 text-3xl transition-colors hover:bg-white hover:text-black"
              >
                ×
              </button>
            </header>

            {/* Room category filters */}

            <div
              aria-label="Filter by room category"
              className="mt-7 flex gap-2 overflow-x-auto pb-4 [scrollbar-width:none]"
            >
              <button
                type="button"
                aria-pressed={category === "all"}
                onClick={() => selectCategory("all")}
                className={`min-h-11 shrink-0 rounded-full border px-5 text-sm transition-colors ${
                  category === "all"
                    ? "border-[#dedacf] bg-[#dedacf] text-black"
                    : "border-white/25 hover:border-white"
                }`}
              >
                All Rooms
              </button>

              {rooms.map((room) => (
                <button
                  key={room.id}
                  type="button"
                  aria-pressed={category === room.id}
                  onClick={() => selectCategory(room.id)}
                  className={`min-h-11 shrink-0 rounded-full border px-5 text-sm transition-colors ${
                    category === room.id
                      ? "border-[#dedacf] bg-[#dedacf] text-black"
                      : "border-white/25 hover:border-white"
                  }`}
                >
                  {room.name}
                </button>
              ))}
            </div>

            {photo ? (
              <>
                {/* Main photograph */}

                <div
                  onTouchStart={(event) => {
                    touchStart.current =
                      event.touches[0].clientX;
                  }}
                  onTouchEnd={(event) => {
                    const distance =
                      touchStart.current -
                      event.changedTouches[0].clientX;

                    if (Math.abs(distance) > 45) {
                      move(distance > 0 ? 1 : -1);
                    }
                  }}
                  className="relative mt-3 h-[42svh] min-h-[240px] touch-pan-y overflow-hidden bg-[#11130f] md:h-[55svh] lg:h-[60svh]"
                >
                  <Image
                    key={`${photo.roomId}-${photo.image}`}
                    src={photo.image}
                    alt={`${photo.roomName} photograph`}
                    fill
                    sizes="100vw"
                    quality={80}
                    className="object-contain motion-safe:animate-[discoverPhotoFade_650ms_ease-out_both]"
                  />

                  {count > 1 && (
                    <>
                      <button
                        type="button"
                        onClick={() => move(-1)}
                        aria-label="Previous photograph"
                        className="absolute left-3 top-1/2 flex size-12 -translate-y-1/2 items-center justify-center rounded-full bg-black/50 text-3xl text-white hover:bg-black/80"
                      >
                        ‹
                      </button>

                      <button
                        type="button"
                        onClick={() => move(1)}
                        aria-label="Next photograph"
                        className="absolute right-3 top-1/2 flex size-12 -translate-y-1/2 items-center justify-center rounded-full bg-black/50 text-3xl text-white hover:bg-black/80"
                      >
                        ›
                      </button>
                    </>
                  )}
                </div>

                {/* Photograph information */}

                <div className="flex flex-wrap items-center justify-between gap-4 py-5">

                  <div aria-live={playing ? "off" : "polite"}>
                    <h3 className="font-serif text-2xl md:text-3xl">
                      {photo.roomName}
                    </h3>

                    <p className="mt-1 text-sm text-white/60">
                      Photograph {current + 1} of {count}
                    </p>
                  </div>

                  {count > 1 && (
                    <button
                      type="button"
                      aria-pressed={playing}
                      onClick={() => {
                        if (
                          !playing &&
                          window.matchMedia(
                            "(prefers-reduced-motion: reduce)"
                          ).matches
                        ) return;

                        setPlaying((value) => !value);
                      }}
                      className="rounded-full border border-white/40 px-5 py-3 text-sm transition-colors hover:bg-white hover:text-black motion-reduce:hidden"
                    >
                      {playing
                        ? "Ⅱ Pause slideshow"
                        : "▶ Play slideshow"}
                    </button>
                  )}
                </div>

                {/* Scrollable photograph thumbnails */}

                <div className="flex gap-3 overflow-x-auto pb-5">
                  {filtered.map((item, index) => (
                    <button
                      key={`${item.roomId}-${item.image}-${index}`}
                      type="button"
                      aria-label={`View ${item.roomName} photograph ${index + 1}`}
                      aria-current={current === index}
                      onClick={() => setActive(index)}
                      className={`relative aspect-[4/3] w-20 shrink-0 overflow-hidden border-2 transition-opacity md:w-28 ${
                        current === index
                          ? "border-[#dedacf] opacity-100"
                          : "border-transparent opacity-50 hover:opacity-100"
                      }`}
                    >
                      <Image
                        src={item.image}
                        alt=""
                        fill
                        loading="lazy"
                        sizes="112px"
                        quality={45}
                        className="object-cover"
                      />
                    </button>
                  ))}
                </div>
              </>
            ) : (
              <div className="flex min-h-[300px] items-center justify-center">
                <p>Photographs are not yet available for this category.</p>
              </div>
            )}

            <div className="mt-auto flex flex-wrap items-center justify-between gap-5 border-t border-white/15 py-5">
              <button
                type="button"
                onClick={closeGallery}
                className="text-sm uppercase tracking-wider underline underline-offset-4"
              >
                Continue exploring
              </button>

              <Link
                href="/#booking"
                onClick={closeGallery}
                className="inline-flex min-h-12 items-center justify-center rounded-full bg-[#dedacf] px-8 text-sm font-medium uppercase tracking-wider text-black transition-colors hover:bg-white"
              >
                Book Your Stay
              </Link>
            </div>

          </div>
        )}
      </dialog>

      <style>{`
        @keyframes discoverPhotoFade {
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
