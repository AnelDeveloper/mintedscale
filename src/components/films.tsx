import Image from "next/image";
import { media, type Partner } from "@/lib/config";
import type { Dictionary } from "@/lib/i18n";
import { Arrow } from "./hero";
import { Heading, Lede, Section } from "./section";
import { VideoFrame } from "./video-frame";

/**
 * Reserved, not invented. Partners whose product is live get a card that
 * opens it; the frames still empty ask the question instead of pretending to
 * answer it.
 */
export function Films({ t }: { t: Dictionary }) {
  const f = t.films;

  return (
    <Section id="films" index={f.index} eyebrow={f.eyebrow}>
      <div className="grid gap-[clamp(1.5rem,3vw,3rem)] lg:grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)] lg:items-end">
        <Heading lines={f.headline} />
        <Lede>{f.body}</Lede>
      </div>

      <div className="mt-[clamp(1.75rem,3.2vw,2.75rem)] grid grid-cols-1 gap-4 sm:grid-cols-3">
        {media.films.map((film, i) => (
          <figure
            key={film.id}
            data-reveal
            style={{ "--reveal-delay": `${i * 90}ms` } as React.CSSProperties}
          >
            {film.partner ? (
              <PartnerCard partner={film.partner} openLabel={f.openApp} />
            ) : (
              <VideoFrame
                src={film.src}
                poster={film.poster}
                label={f.slotLabel}
                reservedLabel={t.video.reserved}
                playLabel={t.video.play}
                ratio="9/16"
              />
            )}
            <figcaption className="ms-mono mt-3 flex items-center justify-between gap-3">
              <span className="text-gold-300">{film.partner ? f.liveStatus : f.status}</span>
              <span className="text-[0.5625rem] text-char">
                {f.frameWord} {i + 1}
              </span>
            </figcaption>
          </figure>
        ))}
      </div>

      <div className="mt-[clamp(1.5rem,2.8vw,2.25rem)]" data-reveal>
        <a href="#apply" className="ms-btn ms-btn-gold ms-sheen">
          {f.cta}
          <Arrow />
        </a>
      </div>
    </Section>
  );
}

/**
 * A live partner: their photo, their name and the product, as one link to the
 * product itself. The photo is decorative; the text carries the link's name.
 */
function PartnerCard({ partner, openLabel }: { partner: Partner; openLabel: string }) {
  return (
    <a
      href={partner.href}
      target="_blank"
      rel="noopener"
      className="ms-video group block aspect-[9/16]"
    >
      <Image
        src={partner.image}
        alt=""
        fill
        sizes="(min-width: 640px) 33vw, 100vw"
        className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
      />
      <span
        aria-hidden="true"
        className="absolute inset-0 bg-[linear-gradient(180deg,rgba(8,7,6,0)_42%,rgba(8,7,6,0.94)_100%)]"
      />
      <span className="absolute inset-x-0 bottom-0 flex flex-col gap-2.5 p-5 sm:p-6">
        <span className="ms-mono text-gold-300">{partner.product}</span>
        <span className="ms-display text-[clamp(1.5rem,2.4vw,2.1rem)] text-bone">{partner.name}</span>
        <span className="ms-mono mt-2 text-gold-200 transition-colors group-hover:text-gold-100">
          {openLabel} ↗
        </span>
      </span>
    </a>
  );
}
