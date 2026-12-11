import Image from "next/image";
import { team, type TeamMember } from "@/lib/config";
import { CoinMark } from "./coin-mark";
import type { Dictionary } from "@/lib/i18n";
import { Heading, Lede, Section } from "./section";

/**
 * The people behind the work. Kept small on purpose: a face, a name and one
 * line on what that person does for you. Nothing here is a credential the
 * rest of the page doesn't already back up.
 */
export function Team({ t }: { t: Dictionary }) {
  const s = t.team;

  return (
    <Section id="team" index={s.index} eyebrow={s.eyebrow}>
      <div className="grid gap-[clamp(1.5rem,3vw,3rem)] lg:grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)] lg:items-end">
        <Heading lines={s.headline} />
        <Lede>{s.body}</Lede>
      </div>

      {/* Builder left, seller right, and between them what passes from one
          to the other: a spark runs along the rule from the product side to
          the audience side, through the coin. */}
      <div className="mt-[clamp(1.75rem,3.2vw,2.75rem)] grid grid-cols-1 items-stretch gap-4 md:grid-cols-[minmax(0,1fr)_minmax(9rem,0.62fr)_minmax(0,1fr)] md:gap-[clamp(1rem,2vw,1.75rem)]">
        <PersonCard person={team[0]} t={t} delay={0} />

        <div
          className="flex flex-col items-center gap-5 self-center py-6 text-center md:py-0"
          data-reveal
          style={{ "--reveal-delay": "90ms" } as React.CSSProperties}
        >
          <p className="ms-display text-[clamp(1.05rem,1.6vw,1.35rem)] leading-tight">
            <span className="block text-bone">{s.bridge.lines[0]}</span>
            <span className="ms-gold-sweep block">{s.bridge.lines[1]}</span>
          </p>

          <div className="relative flex w-full items-center justify-center" aria-hidden="true">
            <span className="ms-team-track absolute inset-x-0 top-1/2">
              <span className="ms-team-spark" />
            </span>
            <span className="relative grid place-items-center rounded-full bg-ink p-1.5 shadow-[0_0_40px_-6px_rgba(217,169,76,0.55)]">
              <CoinMark size={40} id="team" />
            </span>
          </div>

          <p className="ms-mono flex items-center gap-2 text-[0.5625rem]">
            <span className="text-bone">{s.bridge.flow[0]}</span>
            <span className="text-gold-400" aria-hidden="true">→</span>
            <span className="text-gold-300">{s.bridge.flow[1]}</span>
          </p>
        </div>

        <PersonCard person={team[1]} t={t} delay={180} />
      </div>
    </Section>
  );
}

/**
 * A face, a name and one line. The whole photo, uncropped: grey at rest,
 * colour when the card is hovered, so the person comes forward as you look.
 */
function PersonCard({ person, t, delay }: { person: TeamMember; t: Dictionary; delay: number }) {
  const copy = t.team.people[person.id];
  return (
    <article
      className="ms-panel ms-gloss group h-full overflow-hidden"
      data-reveal
      style={{ "--reveal-delay": `${delay}ms` } as React.CSSProperties}
    >
      <div className="relative aspect-square overflow-hidden border-b border-[var(--rule-gold)] bg-[linear-gradient(160deg,rgba(28,22,16,0.9),rgba(9,8,6,0.95))]">
        {person.photo ? (
          <Image
            src={person.photo}
            alt={person.name}
            fill
            sizes="(min-width: 768px) 34vw, 100vw"
            className="object-cover grayscale transition-[filter] duration-500 ease-out group-hover:grayscale-0"
          />
        ) : (
          <span
            aria-hidden="true"
            className="ms-display ms-gold absolute inset-0 grid place-items-center text-[clamp(2.5rem,5vw,4rem)]"
          >
            {person.initials}
          </span>
        )}
      </div>

      <div className="p-5 sm:p-6">
        <h3 className="ms-display text-[clamp(1.25rem,2vw,1.6rem)] text-bone">{person.name}</h3>
        <p className="ms-mono mt-2 text-gold-300">{copy.role}</p>
        <p className="mt-3 text-[0.9375rem] leading-relaxed text-ash">{copy.note}</p>
      </div>
    </article>
  );
}
