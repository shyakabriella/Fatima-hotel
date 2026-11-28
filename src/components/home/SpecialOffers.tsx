import MassageGallery from "./MassageGallery";
import SpaGallery from "./SpaGallery";
import GymGallery from "./GymGallery";
import { BookingButton } from "@/components/home/BookingBar";
import Media from "@/components/ui/Media";

const offers = [
  {
    id: "gym-fitness",
    title: "Gym & Fitness",
    description: "Stay active, energized and refreshed.",
    image: "gym.jpg",
  },
  {
    id: "spa-wellness",
    title: "Spa & Wellness",
    description: "Relax, recharge and restore your balance.",
    image: "spa.jpg",
  },
  {
    id: "massage-therapy",
    title: "Massage Therapy",
    description: "Unwind and enjoy peaceful moments.",
    image: "massage.jpg",
  },
];

export default function SpecialOffers() {
  return (
    <section
      id="offers"
      aria-labelledby="offers-heading"
      className="editorial-section w-full bg-brand-burgundy text-brand-beige"
    >
      <div className="mx-auto max-w-[1920px] px-5 py-12 md:px-10 lg:py-14">

        <div className="mb-12 grid items-center gap-6 lg:mb-16 lg:grid-cols-[1fr_1.6fr_1.2fr_auto] lg:gap-10">

          <h2
            id="offers-heading"
            data-reveal className="editorial-title"
          >
            Offers
          </h2>

          <p className="max-w-[470px] text-base leading-relaxed md:text-lg xl:text-xl">
            More reasons to stay, dine and explore,
            with memorable experiences at Fatima.
          </p>

          <div className="max-w-[310px]">

            <label htmlFor="offers-property" className="sr-only">
              Select property
            </label>

            <select
              id="offers-property"
              className="w-full border-b border-[#dedacf]/60 bg-transparent py-3 text-sm uppercase outline-none focus:border-white md:text-base"
            >
              <option className="bg-brand-burgundy">
                Fatima Hotel
              </option>
            </select>

          </div>

          <div>
            <a
              href="#offers-grid"
              className="hotel-button offer-all"
            >
              See All
            </a>
          </div>

        </div>

        <div
          id="offers-grid"
          className="mobile-rail grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3"
        >

          {offers.map((offer) => (
            offer.id === "massage-therapy" ? (
              <MassageGallery key="massage-therapy" />
            ) : 
            offer.id === "spa-wellness" ? (
              <SpaGallery key="spa-wellness" />
            ) : 
            offer.id === "gym-fitness" ? (
              <GymGallery key="gym-fitness" />
            ) : 

            <article
              key={offer.id}
              data-reveal className="photo-card group relative isolate aspect-[4/5] min-h-[240px] overflow-hidden bg-brand-wine"
            >

              <Media src={`/images/offers/${offer.image}`} alt={offer.title} sizes="(max-width: 639px) 74vw, (max-width: 1023px) 50vw, 33vw" />

              <div
                aria-hidden="true"
                className="photo-overlay"
              />

              <div className="photo-caption absolute inset-x-0 bottom-0 p-5 xl:p-6">

                <h3 className="font-serif text-[25px] leading-tight xl:text-[30px]">
                  {offer.title}
                </h3>

                <p className="mt-2 text-sm leading-relaxed xl:text-base">
                  {offer.description}
                </p>
                <BookingButton className="editorial-link">Book your stay<span className="sr-only"> · {offer.title}</span></BookingButton>

              </div>

            </article>

          ))}

        </div>

      </div>
    </section>
  );
}
