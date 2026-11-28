import Media from "@/components/ui/Media";
import type { Metadata } from "next";
import Link from "next/link";
import { stories } from "@/data/stories";

export const metadata: Metadata = {
  title: "Stories",
  description:
    "Discover hospitality, dining, travel and inspiring stories from Fatima Hotel.",
};

export default function StoriesPage() {
  return (
    <section className="min-h-screen bg-brand-beige px-6 py-16 md:px-10">

      <div className="mx-auto max-w-[1600px]">

        <h1 data-reveal className="editorial-title">
          Fatima Stories
        </h1>

        <p className="mt-6 text-lg">
          Discover inspiration, experiences and moments worth sharing.
        </p>

        <div className="mt-12 grid gap-10 md:grid-cols-2 lg:grid-cols-3">

          {stories.map((story) => (
            <article key={story.slug} data-reveal className="group">

              <div className="relative aspect-[4/3] overflow-hidden bg-media">

                <Media src={story.image} alt={story.title} sizes="(max-width: 767px) 100vw, (max-width: 1023px) 50vw, 33vw" />

              </div>

              <p className="mt-5 text-xs uppercase tracking-widest">
                {story.category}
              </p>

              <h2 className="mt-3 font-serif text-3xl">
                {story.title}
              </h2>

              <p className="mt-3 leading-relaxed">
                {story.description}
              </p>

              <Link
                href={`/stories/${story.slug}`}
                className="editorial-link mt-3"
              >
                Read More
              </Link>

            </article>
          ))}

        </div>

      </div>

    </section>
  );
}
