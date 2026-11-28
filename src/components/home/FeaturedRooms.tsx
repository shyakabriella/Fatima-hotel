"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import RoomImageSlider from "./RoomImageSlider";

import { rooms } from "@/data/rooms";

const totalRooms = rooms.reduce(
  (total, room) => total + room.quantity,
  0
);

export default function FeaturedRooms() {
  const slider = useRef<HTMLDivElement>(null);

  const [position, setPosition] = useState({
    start: true,
    end: false,
  });

  function updatePosition() {
    const element = slider.current;

    if (!element) return;

    setPosition({
      start: element.scrollLeft <= 5,
      end:
        element.scrollLeft + element.clientWidth >=
        element.scrollWidth - 5,
    });
  }

  function move(direction: number) {
    const element = slider.current;
    const card = element?.querySelector("article");

    if (!element || !card) return;

    element.scrollBy({
      left:
        direction *
        (card.getBoundingClientRect().width + 24),
      behavior: window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches
        ? "instant"
        : "smooth",
    });
  }

  return (
    <section
      id="rooms"
      aria-labelledby="rooms-heading"
      className="w-full overflow-hidden bg-[#f2eee4] px-5 py-14 text-[#171717] md:px-8 lg:py-20"
    >
      <div className="mx-auto max-w-[1920px]">

        <div className="mb-10 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">

          <div>
            <p className="mb-5 text-xs font-medium uppercase tracking-[0.22em] text-brand-primary">
              Stay with us
            </p>

            <h2
              id="rooms-heading"
              className="font-serif text-[clamp(2.5rem,5vw,4.75rem)] font-normal leading-tight tracking-tight"
            >
              Rooms & Suites
            </h2>

            <p className="mt-5 max-w-[750px] text-base leading-relaxed md:text-lg xl:text-xl">
              Discover a welcoming space for every kind
              of stay, with {totalRooms} guest rooms and
              suites across {rooms.length} accommodation
              categories.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              aria-label="Previous room category"
              disabled={position.start}
              onClick={() => move(-1)}
              className="flex size-12 items-center justify-center rounded-full border border-brand-primary text-xl text-brand-primary transition-colors hover:bg-brand-primary hover:text-white disabled:opacity-30 md:size-14"
            >
              ←
            </button>

            <button
              type="button"
              aria-label="Next room category"
              disabled={position.end}
              onClick={() => move(1)}
              className="flex size-12 items-center justify-center rounded-full border border-brand-primary text-xl text-brand-primary transition-colors hover:bg-brand-primary hover:text-white disabled:opacity-30 md:size-14"
            >
              →
            </button>
          </div>

        </div>

        <div
          ref={slider}
          onScroll={updatePosition}
          tabIndex={0}
          aria-label="Fatima accommodation categories"
          className="flex snap-x snap-mandatory gap-6 overflow-x-auto pb-5 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {rooms.map((room) => (
            <article
              key={room.id}
              id={room.id}
              className="group w-[86%] shrink-0 snap-start sm:w-[calc((100%-24px)/2)] lg:w-[calc((100%-48px)/3)]"
            >

              <div className="relative aspect-[4/3] overflow-hidden bg-[#c7c3b6]">
                <RoomImageSlider
                  roomName={room.name}
                  images={room.images}
                  interval={6000}
                />
              </div>

              <div className="pt-6">

                <h3 className="font-serif text-[clamp(1.6rem,2vw,2.4rem)] font-normal leading-tight">
                  {room.name}
                </h3>

                <p className="mt-4 min-h-[56px] text-base leading-relaxed md:text-lg">
                  {room.description}
                </p>

                <Link
                  href="/#booking"
                  className="mt-5 inline-flex items-center gap-5 border-b border-brand-primary pb-2 text-xs font-semibold uppercase tracking-[0.12em] text-brand-primary transition-colors hover:text-black md:text-sm"
                >
                  Book Your Stay
                  <span
                    aria-hidden="true"
                    className="text-xl transition-transform motion-safe:group-hover:translate-x-1"
                  >
                    →
                  </span>
                </Link>

              </div>

            </article>
          ))}
        </div>

        <p className="mt-5 text-center text-xs uppercase tracking-widest text-brand-primary lg:hidden">
          Swipe to explore all room categories
        </p>

      </div>
    </section>
  );
}
