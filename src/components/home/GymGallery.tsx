import RoomImageSlider from "./RoomImageSlider";

const gymImages = [
  "/gm1.jpg",
  "/gm2.jpg",
  "/gm3.jpg",
  "/gm4.jpg",
  "/gm5.jpg",
  "/gm6.jpg",
];

export default function GymGallery() {
  return (
    <article
      id="gym-fitness"
      className="group relative isolate aspect-[4/5] min-h-[350px] overflow-hidden bg-[#53443d]"
    >
      <div className="absolute inset-0">
        <RoomImageSlider
          images={gymImages}
          roomName="Gym & Fitness"
          interval={6000}
        />
      </div>

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-linear-to-t from-black/80 via-black/10 to-transparent"
      />

      <div className="pointer-events-none absolute inset-x-0 bottom-0 z-10 px-6 pb-14 text-[#dedacf] xl:px-8 xl:pb-16">

        <h3 className="font-serif text-[clamp(1.8rem,2.5vw,2.6rem)] font-normal leading-tight">
          Gym & Fitness
        </h3>

        <p className="mt-3 text-base leading-relaxed xl:text-lg">
          Stay active, energized and refreshed.
          Make fitness part of your Fatima experience.
        </p>

        <p className="mt-4 text-xs uppercase tracking-[0.15em]">
          Explore gallery →
        </p>

      </div>
    </article>
  );
}
