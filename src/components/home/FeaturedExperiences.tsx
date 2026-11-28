import GardenGallery from "./GardenGallery";
import RestaurantGallery from "./RestaurantGallery";
import SwimmingPoolGallery from "./SwimmingPoolGallery";
import MeetingGallery from "./MeetingGallery";
import DiscoverRoomsGallery from "@/components/home/DiscoverRoomsGallery";
import Media from "@/components/ui/Media";

const experiences = [
  {
    id: "accommodation",
    title: "Rooms & Suites",
    description: "Comfortable spaces for restful moments.",
    image: "rooms.jpg",
  },
  {
    id: "dining",
    title: "Restaurant",
    description: "Discover delightful flavours.",
    image: "restaurant.jpg",
  },
  {
    id: "swimming",
    title: "Swimming Pool",
    description: "A refreshing escape from everyday life.",
    image: "swimming-pool.jpg",
  },
  {
    id: "events",
    title: "Meetings & Events",
    description: "Thoughtful spaces for meaningful gatherings.",
    image: "conference.jpg",
  },
  {
    id: "gardens",
    title: "Gardens & Weddings",
    description: "Beautiful settings for special celebrations.",
    image: "garden.jpg",
  },
  {
    id: "lounge",
    title: "Bar & Lounge",
    description: "Relax, reconnect and enjoy the moment.",
    image: "lounge.jpg",
  },
];

export default function FeaturedExperiences() {
  return (
    <section
      id="experiences"
      aria-labelledby="experiences-heading"
      className="editorial-section bg-brand-beige px-6 py-14 md:px-10 lg:py-20"
    >
      <div className="mx-auto max-w-[1920px]">

        <h2
          id="experiences-heading"
          data-reveal className="editorial-title"
        >
          Discover Fatima
        </h2>

        <p className="mt-6 text-lg text-foreground">
          Exceptional experiences, thoughtfully designed for you.
        </p>

        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">

          {experiences.map((item) => (
            item.id === "gardens" ? (
              <GardenGallery key="gardens" />
            ) : 
            item.id === "dining" ? (
              <RestaurantGallery key="dining" />
            ) : 
            item.id === "swimming" ? (
              <SwimmingPoolGallery key="swimming" />
            ) : 
            item.id === "events" ? (
              <MeetingGallery key="events" />
            ) : 
            item.id === "accommodation" ? (
              <DiscoverRoomsGallery key="accommodation" />
            ) : 
            <article
              id={item.id}
              key={item.id}
              data-reveal className="photo-card group relative isolate aspect-[1.88/1] min-h-[175px] overflow-hidden bg-brand-deep"
            >

              <Media src={`/images/experiences/${item.image}`} alt={item.title} sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 33vw" />

              <div
                aria-hidden="true"
                className="photo-overlay"
              />

              <div className="photo-caption absolute inset-x-0 bottom-0 p-6 text-brand-cream xl:p-8">

                <h3 className="font-serif text-3xl font-normal">
                  {item.title}
                </h3>

                <p className="mt-3 text-base leading-relaxed xl:text-lg">
                  {item.description}
                </p>

              </div>

            </article>
          ))}

        </div>

      </div>
    </section>
  );
}
