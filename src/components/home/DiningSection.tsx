import Link from "next/link";
import Media from "@/components/ui/Media";
import AmbientVideo from "@/components/ui/AmbientVideo";
import { hasPublicMedia } from "@/lib/public-media";

export default function DiningSection() {

  const imagePath = "/biff.jpg";
  const videoPath = "/videos/fatima-dining.mp4";

  return (
    <section
      id="dine"
      aria-labelledby="dining-heading"
      className="editorial-section w-full bg-brand-beige text-foreground"
    >
      <div className="mx-auto grid max-w-[1920px] grid-cols-1 items-start gap-10 px-6 py-12 md:px-10 lg:grid-cols-[1.5fr_1fr] lg:gap-20 lg:py-16 xl:gap-32">

        <div data-reveal="left" className="hotel-media relative aspect-[1.47/1] w-full overflow-hidden bg-media">

          <Media src={imagePath} alt="Restaurant and dining experience at Fatima Hotel" sizes="(max-width: 1023px) 100vw, 60vw" />
          {hasPublicMedia(videoPath) && <AmbientVideo src={videoPath} />}
        </div>

        <div data-reveal="right" className="editorial-copy flex flex-col items-start">

          <h2
            id="dining-heading"
            data-reveal className="editorial-title"
          >
            DINE
          </h2>

          <div className="mt-7 space-y-5 text-base leading-[1.55] md:text-lg xl:text-[20px]">

            <p>
              Discover the joy of dining at Fatima,
              where thoughtful preparation, delightful
              flavours and warm hospitality come together.
              Every meal is an opportunity to enjoy good
              food and create meaningful memories.
            </p>

            <p>
              From relaxed breakfasts to memorable
              evenings, our approach to hospitality
              celebrates the simple pleasure of sharing
              a meal. Take time to reconnect with family,
              friends and colleagues in a welcoming
              atmosphere.
            </p>

            <p>
              At Fatima, we believe dining is more than
              a meal. It is an experience to savour,
              enjoy and remember.
            </p>

          </div>

          <Link
            href="/stories/taste-of-rwanda"
            className="hotel-button mt-6"
          >
            Explore local flavours
          </Link>

        </div>

      </div>
    </section>
  );
}
