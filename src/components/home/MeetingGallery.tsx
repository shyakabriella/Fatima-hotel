import RoomImageSlider from "./RoomImageSlider";

const meetingImages = [
  "/meet.jpg",
  "/meet1.jpg",
  "/meet2.jpg",
  "/meet3.jpg",
];

export default function MeetingGallery() {
  return (
    <article
      id="events"
      className="group relative isolate aspect-[1.88/1] min-h-[230px] overflow-hidden bg-[#34372c]"
    >
      <div className="absolute inset-0">
        <RoomImageSlider
          images={meetingImages}
          roomName="Meetings & Events"
          interval={6000}
        />
      </div>

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-linear-to-t from-black/80 via-black/10 to-transparent"
      />

      <div className="pointer-events-none absolute inset-x-0 bottom-0 z-10 px-6 pb-14 text-[#e8e3d4] xl:px-8 xl:pb-16">

        <h3 className="font-serif text-[clamp(1.7rem,2.4vw,2.4rem)] font-normal leading-tight">
          Meetings & Events
        </h3>

        <p className="mt-3 text-sm leading-relaxed md:text-base xl:text-lg">
          Thoughtful spaces for meaningful gatherings.
        </p>

        <p className="mt-3 text-xs uppercase tracking-[0.15em]">
          Explore gallery →
        </p>

      </div>
    </article>
  );
}
