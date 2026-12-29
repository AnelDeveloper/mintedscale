"use client";

import { useEffect, useRef, type ReactNode } from "react";

/** The team steps in once, when it comes into view. */
export function TeamReveal({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current!;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    el.classList.add("anim");
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        el.classList.add("in");
      },
      { threshold: 0.3 },
    );
    observer.observe(el);
    return () => {
      observer.disconnect();
      el.classList.remove("anim", "in");
    };
  }, []);

  return (
    <div className="team" ref={ref}>
      {children}
    </div>
  );
}
