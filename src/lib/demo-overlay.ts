import type { Cues } from "./demo-cues";

/**
 * Draws the "analysis" over a playing demo: corner brackets around what is being
 * pointed at, a leader line to its tag, the typed title and the timeline.
 *
 * It writes to the DOM directly, once per frame, because running this through
 * React state would re-render the whole demo 60 times a second. The elements it
 * touches are rendered once and never updated by React.
 */
export function attachOverlay(stage: HTMLElement, video: HTMLVideoElement, cues: Cues): () => void {
  const layer = stage.querySelector<SVGSVGElement>(".ld");
  const phone = video.closest<HTMLElement>(".phone");
  if (!layer || !phone) return () => {};

  const leaderOut = layer.querySelector<SVGPathElement>(".lo")!;
  const leaderIn = layer.querySelector<SVGPathElement>(".li")!;
  const brackets = layer.querySelector<SVGPathElement>(".bk")!;
  const tapRing = layer.querySelector<SVGCircleElement>(".tp")!;
  const typed = stage.querySelector<HTMLElement>(".typed");
  const typedText = typed?.querySelector("span");
  const timeline = stage.querySelector<HTMLElement>(".tl");

  const tags = new Map<string, HTMLElement>();
  stage.querySelectorAll<HTMLElement>("[data-k]").forEach((el) => tags.set(el.dataset.k!, el));

  type Rect = { x: number; y: number; w: number; h: number };
  let layout: { video: Rect; phone: Rect; anchors: Map<string, { x: number; y: number }> } | null = null;
  let box: number[] | null = null;
  let boxAlpha = 0;
  let leaderAlpha = 0;
  let activeTag = "";
  let shownText = "";
  let frame = 0;

  const round = (n: number) => Math.round(n * 10) / 10;
  const active = <T extends readonly [number, number, ...unknown[]]>(
    list: readonly T[] | undefined,
    t: number,
  ) => list?.find((cue) => t >= cue[0] && t < cue[1]);

  function measure() {
    const origin = stage.getBoundingClientRect();
    const rect = (el: Element): Rect => {
      const b = el.getBoundingClientRect();
      return { x: b.left - origin.left, y: b.top - origin.top, w: b.width, h: b.height };
    };
    const anchors = new Map<string, { x: number; y: number }>();
    tags.forEach((el, key) => {
      const dot = rect(el.querySelector("i")!);
      anchors.set(key, { x: dot.x + dot.w / 2, y: dot.y + dot.h / 2 });
    });
    return { video: rect(video), phone: rect(phone!), anchors };
  }

  function draw(t: number, snap = false) {
    layout ??= measure();
    const v = layout.video;
    const focus = active(cues.focus, t);

    if (focus) {
      const [from, to, tag, start, end = start] = focus;
      const progress = (t - from) / (to - from);
      const at = start.map((n, i) => n + (end[i] - n) * progress);
      const target = [
        v.x + (v.w * at[0]) / 100,
        v.y + (v.h * at[1]) / 100,
        v.x + (v.w * at[2]) / 100,
        v.y + (v.h * at[3]) / 100,
      ];
      box = !box || snap || boxAlpha < 0.04 ? target : box.map((n, i) => n + (target[i] - n) * 0.24);
      if (activeTag !== tag) {
        activeTag = tag;
        leaderAlpha = 0;
      }
    }

    const goal = focus ? 1 : 0;
    boxAlpha = snap ? goal : boxAlpha + (goal - boxAlpha) * 0.22;
    leaderAlpha = snap ? goal : leaderAlpha + (goal - leaderAlpha) * 0.14;

    if (box) {
      const [x0, y0, x1, y1] = box.map(round);
      const arm = Math.min(11, (x1 - x0) / 3, (y1 - y0) / 3);
      brackets.setAttribute(
        "d",
        `M${x0},${y0 + arm}V${y0}H${x0 + arm}M${x1 - arm},${y0}H${x1}V${y0 + arm}` +
          `M${x1},${y1 - arm}V${y1}H${x1 - arm}M${x0 + arm},${y1}H${x0}V${y1 - arm}`,
      );

      const anchor = layout.anchors.get(activeTag);
      if (anchor) {
        const p = layout.phone;
        const right = anchor.x > p.x + p.w / 2;
        const edge = round(right ? p.x + p.w : p.x);
        const startX = round(anchor.x + (right ? -10 : 10));
        const bendX = round((startX + edge) / 2);
        const y = round(Math.max(y0 + arm, Math.min(y1 - arm, anchor.y)));
        leaderOut.setAttribute("d", `M${startX},${round(anchor.y)}H${bendX}V${y}H${edge}`);
        leaderIn.setAttribute("d", `M${edge},${y}H${right ? x1 : x0}`);
      }
    }
    brackets.style.opacity = String(round(boxAlpha * 10) / 10);
    leaderOut.style.opacity = leaderIn.style.opacity = String(Math.round(leaderAlpha * boxAlpha * 60) / 100);

    const tap = active(cues.taps, t);
    if (tap) {
      const p = (t - tap[0]) / (tap[1] - tap[0]);
      tapRing.setAttribute("cx", String(round(v.x + (v.w * tap[2]) / 100)));
      tapRing.setAttribute("cy", String(round(v.y + (v.h * tap[3]) / 100)));
      tapRing.setAttribute("r", String(round(7 + 17 * p)));
      tapRing.style.opacity = String(round(1 - p * p));
    } else {
      tapRing.style.opacity = "0";
    }

    const title = active(cues.titles, t);
    const lit: Record<string, boolean> = cues.titles
      ? {
          cut: cues.cuts?.some((c) => t >= c && t < c + 0.3) ?? false,
          detail: focus?.[2] === "detail",
          motion: Boolean(active(cues.animations, t)),
          text: Boolean(title),
        }
      : { [focus?.[2] ?? ""]: true };
    tags.forEach((el, key) => el.classList.toggle("on", Boolean(lit[key])));

    if (typed && typedText) {
      const text = title ? title[2].slice(0, Math.ceil((t - title[0]) * 30)) : "";
      if (text !== shownText) typedText.textContent = shownText = text;
      typed.classList.toggle("ty", Boolean(title));
    }
    timeline?.style.setProperty("--p", (t / cues.duration).toFixed(4));
  }

  const tick = () => {
    frame = 0;
    draw(video.currentTime);
    if (!video.paused && !video.ended) frame = requestAnimationFrame(tick);
  };
  const start = () => {
    if (!frame) frame = requestAnimationFrame(tick);
  };
  const remeasure = () => {
    layout = null;
    if (video.paused) draw(video.currentTime, true);
  };
  const onSeeked = () => {
    if (video.paused) draw(video.currentTime, true);
  };

  video.addEventListener("playing", start);
  video.addEventListener("seeked", onSeeked);
  const resize = new ResizeObserver(remeasure);
  resize.observe(stage);
  let alive = true;
  void document.fonts?.ready.then(() => alive && remeasure());
  draw(video.currentTime, true);
  if (!video.paused) start();

  return () => {
    alive = false;
    cancelAnimationFrame(frame);
    resize.disconnect();
    video.removeEventListener("playing", start);
    video.removeEventListener("seeked", onSeeked);
  };
}
