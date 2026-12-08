"use client";

import { useEffect } from "react";

/**
 * Lifts the curtain on each `[data-reveal]` photograph as it scrolls in, and
 * mints the bridge coin once. Only things still below the fold are ever
 * hidden, so a visitor never waits for something already on screen, and
 * without JavaScript or with reduced motion nothing is hidden at all.
 */
export function EcoMotion() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (!("IntersectionObserver" in window)) return;

    const below = (el: Element) => el.getBoundingClientRect().top > window.innerHeight;
    const photos = [...document.querySelectorAll<HTMLElement>(".eco [data-reveal]")].filter(below);
    const coin = document.querySelector<HTMLElement>(".eco-bridge .eco-coin");

    photos.forEach((el) => el.classList.add("is-waiting"));

    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          const el = entry.target as HTMLElement;
          if (el === coin) el.classList.add("is-minted");
          else el.classList.remove("is-waiting");
          io.unobserve(el);
        }
      },
      { rootMargin: "0px 0px -12% 0px", threshold: 0.01 },
    );

    photos.forEach((el) => io.observe(el));
    if (coin && below(coin)) io.observe(coin);

    return () => {
      io.disconnect();
      photos.forEach((el) => el.classList.remove("is-waiting"));
    };
  }, []);

  return null;
}
