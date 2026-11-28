import Link from "next/link";
import RoomImageSlider from "./RoomImageSlider";

const wellnessImages = [
  "/mas7.jpg",
  "/mass6.jpg",
  "/mass8.jpg",
  "/mass9.jpg",
  "/mass10.jpg",
  "/mss.jpg",
  "/mss1.jpg",
  "/mass3.jpg",
  "/mass4.jpg",
  "/mass5.jpg",
  "/gm1.jpg",
  "/gm2.jpg",
  "/gm3.jpg",
  "/gm4.jpg",
  "/gm5.jpg",
  "/gm6.jpg",
];

type WellnessSectionProps = {
  showDetails?: boolean;
};

export default function WellnessSection({
  showDetails = true,
}: WellnessSectionProps) {
  return (
    <section
      id="wellness"
      aria-labelledby="wellness-heading"
      className="w-full overflow-hidden bg-[#e8e3d4] text-[#171717]"
    >
      <div className="mx-auto grid max-w-[1920px] grid-cols-1 items-start gap-10 px-5 py-14 md:px-10 lg:grid-cols-[1.5fr_1fr] lg:gap-20 lg:py-24 xl:gap-32 xl:px-[50px]">

        {/* Wellness photographs */}

        <div className="relative aspect-[1.47/1] w-full overflow-hidden bg-[#c7c3b6]">

          <RoomImageSlider
            images={wellnessImages}
            roomName="Fatima Wellness"
            interval={7000}
          />

        </div>

        {/* Wellness introduction */}

        <div className="flex flex-col items-start">

          <h2
            id="wellness-heading"
            className="font-serif text-[clamp(2.8rem,5vw,5.5rem)] font-normal leading-[1.1] tracking-tight motion-safe:animate-[wellnessEntrance_800ms_ease-out_both]"
          >
            Wellness
          </h2>

          <h3 className="mt-8 font-serif text-[clamp(1.5rem,2vw,2.2rem)] font-normal leading-snug motion-safe:animate-[wellnessEntrance_1000ms_ease-out_both]">
            Restore your balance, renew your senses.
          </h3>

          <div className="mt-5 space-y-5 text-[clamp(1rem,1.35vw,1.5rem)] leading-[1.65] motion-safe:animate-[wellnessEntrance_1200ms_ease-out_both]">

            <p>
              Take time to relax, refresh and reconnect.
              Discover a peaceful environment where
              wellness becomes part of your stay.
            </p>

            <p>
              Whether you prefer an energizing workout,
              a relaxing spa experience or a soothing
              massage, Fatima welcomes you to enjoy
              every moment at your own pace.
            </p>

          </div>

          {/* Wellness services */}

          <div className="mt-7 w-full divide-y divide-black/15 border-y border-black/15">

            {[
              {
                title: "Gym & Fitness",
                href: "/#gym-fitness",
              },
              {
                title: "Spa & Wellness",
                href: "/#spa-wellness",
              },
              {
                title: "Massage Therapy",
                href: "/#massage-therapy",
              },
            ].map((service) => (

              <Link
                key={service.title}
                href={service.href}
                className="group flex min-h-14 items-center justify-between gap-4 py-4 text-base transition-colors hover:text-brand-primary md:text-lg"
              >
                <span>{service.title}</span>

                <span
                  aria-hidden="true"
                  className="text-xl transition-transform duration-300 motion-safe:group-hover:translate-x-1"
                >
                  →
                </span>
              </Link>

            ))}

          </div>

          {showDetails && (
            <Link
              href="/wellness"
              className="mt-8 inline-flex min-h-[58px] items-center justify-center rounded-full border border-black px-8 py-4 text-sm font-medium transition-colors duration-300 hover:bg-brand-primary hover:text-white hover:border-brand-primary md:text-base"
            >
              View Details
            </Link>
          )}

        </div>

      </div>

      <style>{`
        @keyframes wellnessEntrance {
          from {
            opacity: 0;
            transform: translateY(14px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>

    </section>
  );
}
