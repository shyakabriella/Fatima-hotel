"use client";

import { useEffect, useState } from "react";

export default function ScrollEffects() {
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const top = document.getElementById("page-start");
    const threshold = document.getElementById("scroll-threshold");
    if (!("IntersectionObserver" in window)) return;

    const scroll = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (entry.target === top) {
          document.documentElement.classList.toggle("header-scrolled", !entry.isIntersecting);
        } else {
          setShowTop(!entry.isIntersecting && entry.boundingClientRect.top < 0);
        }
      }
    });
    if (top) scroll.observe(top);
    if (threshold) scroll.observe(threshold);

    const reveal = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        // Only animate elements approached from below, so visible content stays stable on hydration.
        if (entry.boundingClientRect.top > window.innerHeight * 0.35) {
          entry.target.classList.add("reveal-entered");
        }
        reveal.unobserve(entry.target);
      }
    }, { threshold: 0.08 });

    const observed = new WeakSet<Element>();
    function observeContent() {
      document.querySelectorAll("[data-reveal]").forEach((element) => {
        if (observed.has(element)) return;
        observed.add(element);
        reveal.observe(element);
      });
    }
    observeContent();
    const main = document.getElementById("main-content");
    const changes = new MutationObserver(observeContent);
    if (main) changes.observe(main, { childList: true, subtree: true });

    return () => {
      scroll.disconnect();
      reveal.disconnect();
      changes.disconnect();
      document.documentElement.classList.remove("header-scrolled");
    };
  }, []);

  return (
    <button
      type="button"
      className="back-top icon-button"
      data-visible={showTop}
      tabIndex={showTop ? 0 : -1}
      aria-hidden={!showTop}
      aria-label="Back to top"
      onClick={() => {
        document.getElementById("main-content")?.focus({ preventScroll: true });
        window.scrollTo({ top: 0 });
      }}
    >
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true"><path d="M12 20V4m-7 7 7-7 7 7" /></svg>
    </button>
  );
}
