import Media from "@/components/ui/Media";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { stories } from "@/data/stories";

type Props = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return stories.map((story) => ({
    slug: story.slug,
  }));
}

export async function generateMetadata({
  params,
}: Props): Promise<Metadata> {
  const { slug } = await params;
  const story = stories.find((item) => item.slug === slug);

  if (!story) return {};

  return {
    title: story.title,
    description: story.description,
    openGraph: { type: "article", title: story.title, description: story.description },
  };
}

export default async function StoryPage({ params }: Props) {
  const { slug } = await params;
  const story = stories.find((item) => item.slug === slug);

  if (!story) notFound();

  return (
    <article className="min-h-screen bg-brand-beige px-6 py-16 md:px-10">

      <div className="mx-auto max-w-[1100px]">

        <Link
          href="/stories"
          className="editorial-link"
        >
          All stories
        </Link>

        <p className="mt-10 text-sm uppercase tracking-widest">
          {story.category}
        </p>

        <h1 className="mt-5 editorial-title">
          {story.title}
        </h1>

        <div className="relative mt-10 aspect-video overflow-hidden bg-media">

          <Media src={story.image} alt={story.title} sizes="(max-width: 1100px) 100vw, 1100px" />

        </div>

        <p className="mt-8 max-w-[65ch] text-xl leading-relaxed">
          {story.description}
        </p>

        <p className="mt-5 max-w-[65ch] text-lg leading-relaxed">
          {story.content}
        </p>

      </div>

    </article>
  );
}
