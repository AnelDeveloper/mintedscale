"use client";

import { useEffect, useRef, type CSSProperties } from "react";
import type { Dictionary } from "@/lib/i18n";
import { Icon } from "./icons";

const OURS = ["film", "edit", "publish", "profiles", "website", "app", "software", "ai", "care"] as const;
const delay = (seconds: number) => ({ "--d": `${seconds}s` }) as CSSProperties;

/**
 * You say what you want, we do nine things, you approve. One CSS sequence of
 * about seven seconds: it starts when 40% is on screen, pauses offscreen, and is
 * ready to play again once it has finished and left the screen.
 */
export function Roles({ t }: { t: Dictionary }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current!;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let finished = false;
    el.classList.add("anim");
    const onEnd = (event: AnimationEvent) => {
      if (event.animationName === "okk") finished = true;
    };
    el.addEventListener("animationend", onEnd);
    const observer = new IntersectionObserver(
      ([entry]) => {
        el.classList.toggle("vis", entry.isIntersecting);
        if (entry.intersectionRatio >= 0.4) el.classList.add("go");
        else if (!entry.isIntersecting && finished) {
          finished = false;
          el.classList.remove("go");
        }
      },
      { threshold: [0, 0.4] },
    );
    observer.observe(el);
    return () => {
      observer.disconnect();
      el.removeEventListener("animationend", onEnd);
      el.classList.remove("anim", "go", "vis");
    };
  }, []);

  return (
    <section className="sec">
      <h2>{t.roles.title}</h2>
      <div className="split who" ref={ref}>
        <div className="card ti">
          <h3>{t.roles.you}</h3>
          <ul className="jobs">
            <li className="job say" style={delay(0)}>
              <span className="chip">
                <Icon name="job-say" />
              </span>
              {t.roles.say}
              <span className="wire" aria-hidden="true">
                <i />
              </span>
            </li>
            <li className="job ok" style={delay(6.1)}>
              <span className="chip">
                <Icon name="job-approve" />
              </span>
              {t.roles.approve}
              <span className="wire back" aria-hidden="true">
                <i />
              </span>
            </li>
          </ul>
        </div>
        <div className="card lit mi">
          <h3>{t.roles.we}</h3>
          <ul className="jobs">
            {OURS.map((job, i) => (
              <li className="job" style={delay(Number((1.2 + i * 0.42).toFixed(2)))} key={job}>
                <span className="chip">
                  <Icon name={`job-${job}`} />
                </span>
                {t.roles.jobs[job]}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
