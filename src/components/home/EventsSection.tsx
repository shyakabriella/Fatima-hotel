import Media from "@/components/ui/Media";

const events = [
  {
    id: "meetings-conferences",
    title: "Meetings & Conferences",
    description:
      "Thoughtful spaces for productive meetings, professional conferences and meaningful corporate gatherings.",
    image: "conference.jpg",
    href: "#events",
    link: "Explore meetings",
  },
  {
    id: "weddings-celebrations",
    title: "Weddings & Celebrations",
    description:
      "Celebrate life's special moments in beautiful surroundings, with warm hospitality and attention to detail.",
    image: "wedding.jpg",
    href: "#gardens",
    link: "Explore gardens",
  },
];

export default function EventsSection() {
  return (
    <section
      id="hotel-events"
      aria-labelledby="hotel-events-heading"
      className="editorial-section w-full bg-brand-beige text-foreground"
    >
      <div className="mx-auto max-w-[1920px] px-6 py-14 md:px-10 lg:py-20">

        <div className="mx-auto max-w-[1120px] text-center">

          <h2
            id="hotel-events-heading"
            data-reveal className="editorial-title"
          >
            Events
          </h2>

          <p className="mt-8 text-lg font-light leading-[1.55] md:text-[22px] xl:text-[27px]">
            From intimate celebrations to professional
            gatherings, Fatima brings people together
            in welcoming spaces designed for meaningful
            and memorable occasions. Thoughtful settings
            and warm hospitality allow you to focus
            on the moments that matter.
          </p>

        </div>

        <div className="mt-12 grid grid-cols-1 gap-10 md:grid-cols-2 md:gap-5 lg:mt-20">

          {events.map((event) => (

            <article
              key={event.id}
              id={event.id}
              data-reveal className="group"
            >

              <div className="relative aspect-[1.5/1] w-full overflow-hidden bg-media">

                <Media src={`/images/events/${event.image}`} alt={event.title} sizes="(max-width: 767px) 100vw, 50vw" />

              </div>

              <div className="px-1 pt-7 md:pt-9">

                <h3 className="font-serif text-[32px] font-normal leading-tight md:text-[40px] xl:text-[46px]">
                  {event.title}
                </h3>

                <p className="mt-4 max-w-[700px] text-base leading-relaxed md:text-lg xl:text-xl">
                  {event.description}
                </p>

                <a href={event.href} className="hotel-button mt-5">{event.link}</a>

              </div>

            </article>

          ))}

        </div>

      </div>
    </section>
  );
}
