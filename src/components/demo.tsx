"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { appCues, teaserCues } from "@/lib/demo-cues";
import { attachOverlay } from "@/lib/demo-overlay";

type Step = { title: string; text: string };

const CUES = { teaser: teaserCues, app: appCues };

/**
 * One "how we do it" demo: three steps beside a stage. The server renders the
 * finished third step, so without scripts, or with reduced motion, the section
 * is complete. Otherwise it starts at step one and plays through once when seen.
 *
 * A video with class `live` belongs to step three only; any other plays throughout.
 */
export function Demo({
  id,
  title,
  steps,
  note,
  overlay,
  children,
}: {
  id: string;
  title: string;
  steps: readonly Step[];
  note?: string;
  overlay?: keyof typeof CUES;
  children: ReactNode;
}) {
  const stageRef = useRef<HTMLDivElement>(null);
  const goRef = useRef<(step: number, byHand?: boolean) => void>(() => {});
  const [step, setStep] = useState(3);
  const [phase, setPhase] = useState<"" | " in" | " in still">("");

  useEffect(() => {
    const stage = stageRef.current!;
    const videos = [...stage.querySelectorAll("video")];
    // React does not write `muted` into server markup, and iOS will not autoplay without it.
    for (const v of videos) v.muted = true;

    if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
      for (const v of videos) v.controls = true;
      goRef.current = setStep;
      setPhase(" in still");
      return;
    }

    let current = 1;
    let visible = false;
    let timers: ReturnType<typeof setTimeout>[] = [];
    const isLive = (v: HTMLVideoElement) => v.classList.contains("live");

    const sync = () => {
      for (const v of videos) {
        if (visible && (!isLive(v) || current === 3)) void v.play().catch(() => {});
        else v.pause();
      }
    };
    const go = (next: number, byHand = false) => {
      if (byHand) timers.forEach(clearTimeout);
      if (next === 3 && current !== 3) for (const v of videos) if (isLive(v)) v.currentTime = 0;
      current = next;
      setStep(next);
      sync();
    };
    goRef.current = go;
    go(1);

    for (const v of videos) if (v.dataset.startPoster) v.poster = v.dataset.startPoster;

    const near = new IntersectionObserver(
      (entries) => {
        if (!entries[0].isIntersecting) return;
        near.disconnect();
        for (const v of videos) v.preload = "auto";
      },
      { rootMargin: "600px" },
    );
    const seen = new IntersectionObserver(
      (entries) => {
        visible = entries[0].isIntersecting;
        sync();
      },
      { threshold: 0.2 },
    );
    const entered = new IntersectionObserver(
      (entries) => {
        if (!entries[0].isIntersecting) return;
        entered.disconnect();
        setPhase(" in");
        timers = [setTimeout(go, 1700, 2), setTimeout(go, 3900, 3)];
      },
      { threshold: 0.5 },
    );
    for (const observer of [near, seen, entered]) observer.observe(stage);
    const detach = overlay && videos[0] ? attachOverlay(stage, videos[0], CUES[overlay]) : undefined;

    return () => {
      for (const observer of [near, seen, entered]) observer.disconnect();
      timers.forEach(clearTimeout);
      detach?.();
    };
  }, [overlay]);

  return (
    <article className="demo" id={id}>
      <div>
        <h3>{title}</h3>
        {steps.map((s, i) => (
          <button
            key={s.title}
            type="button"
            className="st"
            aria-pressed={step === i + 1}
            onClick={() => goRef.current(i + 1, true)}
          >
            <b>{s.title}</b>
            <span>{s.text}</span>
          </button>
        ))}
        {note ? <p className="note">{note}</p> : null}
      </div>
      <div className={`stage${phase}`} data-s={step} ref={stageRef}>
        {children}
        {overlay ? (
          <svg className="ld" aria-hidden="true">
            <path className="lo" />
            <g>
              <path className="li" />
              <path className="bk" />
              <circle className="tp" />
            </g>
          </svg>
        ) : null}
      </div>
    </article>
  );
}
