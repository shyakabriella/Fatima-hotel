"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef, useState } from "react";
import { stories } from "@/data/stories";

export default function StoriesSection({ availableImages }: { availableImages: string[] }) {
  const [index, setIndex] = useState(0);
  const [loaded, setLoaded] = useState([0]);
  const [failed, setFailed] = useState<string[]>([]);
  const touch = useRef<{ x: number; y: number } | null>(null);

  function select(next: number) {
    if (next < 0 || next >= stories.length || next === index) return;
    setIndex(next);
    setLoaded((previous) => previous.includes(next) ? previous : [...previous, next]);
  }

  return (
    <section id="stories" className="stories-section" aria-labelledby="stories-heading">
      <div className="section-shell">
        <div className="stories-heading" data-reveal>
          <div>
            <h2 id="stories-heading" className="editorial-title">Stories</h2>
            <p>A closer look at hospitality, dining and travel.</p>
          </div>
          <Link href="/stories" className="editorial-link">See all stories</Link>
        </div>
        <div
          className="story-carousel"
          role="group"
          aria-roledescription="carousel"
          aria-label="Featured stories"
          tabIndex={0}
          onKeyDown={(event) => {
            if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
            const step = event.key === "ArrowRight" ? 1 : event.key === "ArrowLeft" ? -1 : 0;
            if (!step) return;
            event.preventDefault();
            if (event.target instanceof HTMLAnchorElement && index + step >= 0 && index + step < stories.length) {
              event.currentTarget.focus({ preventScroll: true });
            }
            select(index + step);
          }}
          onTouchStart={(event) => {
            const start = event.touches[0];
            touch.current = event.touches.length === 1 ? { x: start.clientX, y: start.clientY } : null;
          }}
          onTouchCancel={() => { touch.current = null; }}
          onTouchEnd={(event) => {
            const start = touch.current;
            touch.current = null;
            if (!start) return;
            const end = event.changedTouches[0];
            const horizontal = end.clientX - start.x;
            if (Math.abs(horizontal) > 45 && Math.abs(horizontal) > Math.abs(end.clientY - start.y) * 1.35) {
              select(index + (horizontal < 0 ? 1 : -1));
            }
          }}
        >
          <div className="story-media">
            {stories.map((story, position) => (
              <div className="story-photo" data-active={position === index} key={story.slug} aria-hidden={position !== index}>
                <span className="media-placeholder" aria-hidden="true" />
                {loaded.includes(position) && availableImages.includes(story.image) && !failed.includes(story.image) && (
                  <Image src={story.image} alt={story.title} fill sizes="(min-width: 1024px) 55vw, 100vw" className="media-image" onError={() => setFailed((previous) => [...previous, story.image])} />
                )}
              </div>
            ))}
          </div>
          <div className="story-details">
            <div className="story-copy">
              {stories.map((story, position) => (
                <article className="story-panel" data-active={position === index} key={story.slug} inert={position !== index}>
                  <p className="eyebrow">{story.category}</p>
                  <h3>{story.title}</h3>
                  <p>{story.description}</p>
                  <p>{story.content}</p>
                  <Link href={`/stories/${story.slug}`} className="hotel-button">Read more<span className="sr-only"> about {story.title}</span></Link>
                </article>
              ))}
            </div>
            <div className="story-controls">
              <button className="icon-button" type="button" onClick={() => select(index - 1)} aria-disabled={index === 0} aria-label="Previous story">‹</button>
              <div className="story-dots" aria-label="Choose a story">
                {stories.map((story, position) => (
                  <button key={story.slug} type="button" onClick={() => select(position)} aria-current={position === index ? "true" : undefined} aria-label={story.title}><span /></button>
                ))}
              </div>
              <button className="icon-button" type="button" onClick={() => select(index + 1)} aria-disabled={index === stories.length - 1} aria-label="Next story">›</button>
              <span className="sr-only" role="status">{stories[index].title}, story {index + 1} of {stories.length}</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
