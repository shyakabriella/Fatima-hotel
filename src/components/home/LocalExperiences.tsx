import Media from "@/components/ui/Media";

const experiences = [
  {
    id: "local-dining",
    title: "Local dining",
    image: "local-dining.jpg",
    imagePath: "/rst1.jpg",
    description:
      "Discover local flavours and authentic culinary traditions.",
  },
  {
    id: "local-shopping",
    title: "Shop",
    imagePath: "/art.jpg",
    description:
      "Shop for local art, handmade crafts and souvenirs inspired by Rwandan landmarks.",
  },
  {
    id: "local-travel",
    title: "Travel",
    imagePath: "/trv.jpg",
    description:
      "Discover beautiful landscapes, culture and memorable journeys.",
  },
];

export default function LocalExperiences() {
  return (
    <section
      id="local-experiences"
      aria-labelledby="local-experiences-heading"
      className="editorial-section w-full bg-brand-beige text-foreground"
    >
      <div className="mx-auto max-w-[1920px] px-6 py-14 md:px-10 lg:py-20">

        <div className="mx-auto max-w-[950px] text-center">

          <h2
            id="local-experiences-heading"
            data-reveal className="editorial-title"
          >
            Experiences
          </h2>

          <p className="mt-8 text-lg font-light leading-[1.5] md:text-[22px] xl:text-[27px]">
            Discover the character of Rwanda through its
            local flavours, vibrant markets, rich culture
            and beautiful landscapes. Every journey offers
            something new to explore and meaningful
            memories to take home.
          </p>

        </div>

        <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-3 lg:mt-14">

          {experiences.map((experience) => (

            <article
              key={experience.id}
              id={experience.id}
              data-reveal className="experience-card photo-card group relative isolate overflow-hidden bg-brand-deep"
            >

              <div className="experience-media">
                <Media src={experience.imagePath} alt={experience.description} sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 33vw" />
              </div>

              <div
                aria-hidden="true"
                className="photo-overlay"
              />

              <div className="photo-caption absolute inset-x-0 bottom-0 p-5 text-brand-cream">

                <h3 className="text-[30px] font-light leading-tight md:text-[34px] xl:text-[42px]">
                  {experience.title}
                </h3>

                <p className="mt-2 leading-relaxed">
                  {experience.description}
                </p>

              </div>

            </article>

          ))}

        </div>

      </div>
    </section>
  );
}
