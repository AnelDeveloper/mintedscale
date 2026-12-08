"use client";

import Image from "next/image";
import { useMemo, useRef, useState } from "react";
import { briefs, firstProfileId, profiles, type Profile, type ProfileType } from "@/lib/ecosystem/content";

const FILTERS: { label: string; type: ProfileType | null }[] = [
  { label: "All", type: null },
  { label: "Athletes", type: "Athlete" },
  { label: "Creators", type: "Creator" },
  { label: "Influencers", type: "Influencer" },
  { label: "Brands", type: "Brand" },
];

/**
 * A working preview of discovery, using real public athletes and creators
 * from the region, and real brands. None of them is on MintedScale and the frame says so; facts come
 * from Wikipedia and each profile links its source. Briefs stay fictional.
 */
export function EcoPlatform() {
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState("All");
  const [selectedId, setSelectedId] = useState(firstProfileId);
  // Results only animate once the visitor has done something.
  const [touched, setTouched] = useState(false);
  const detailRef = useRef<HTMLElement>(null);
  const resultsRef = useRef<HTMLDivElement>(null);

  const want = FILTERS.find((f) => f.label === filter)?.type ?? null;
  const list = useMemo(() => {
    const q = query.trim().toLowerCase();
    return profiles.filter(
      (p) =>
        (!want || p.type === want) &&
        (!q || `${p.name} ${p.niche} ${p.country} ${p.type}`.toLowerCase().includes(q)),
    );
  }, [query, want]);

  const sel = profiles.find((p) => p.id === selectedId) ?? profiles[0];

  const select = (id: string) => {
    setSelectedId(id);
    // When the detail panel has wrapped below the results (narrow screens),
    // bring it into view so the tap visibly does something.
    const detail = detailRef.current;
    const results = resultsRef.current;
    if (detail && results && detail.offsetTop > results.offsetTop + 10) {
      const smooth = !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      detail.scrollIntoView({ behavior: smooth ? "smooth" : "auto", block: "start" });
    }
  };

  const reset = () => {
    setQuery("");
    setFilter("All");
    setTouched(true);
  };

  return (
    <section id="platform" className="eco-section" aria-labelledby="eco-platform-title">
      <div className="eco-wrap">
        <p className="eco-eyebrow">Platform preview</p>
        <div className="eco-head-row">
          <h2 id="eco-platform-title" className="eco-h2">
            Find each other. Work together.
          </h2>
          <p className="eco-head-row__side eco-side-copy">
            Try the search and the filters on real athletes and creators from the region, and real brands. They are shown as examples
            only: none of them is on MintedScale or has endorsed it, and every fact comes from their public
            Wikipedia page.
          </p>
        </div>

        <div className="eco-frame">
          <div className="eco-frame__bar">
            <div className="eco-frame__title">
              <span aria-hidden="true" className="eco-frame__dot" />
              MintedScale Platform
              <span className="eco-frame__crumb">/ Discover</span>
            </div>
            <span className="eco-sample">Public profiles · Not affiliated</span>
          </div>

          <div className="eco-frame__tools">
            <label htmlFor="eco-search" className="sr-only">
              Search profiles
            </label>
            <input
              id="eco-search"
              type="search"
              className="eco-input"
              placeholder="Search by name, sport or country"
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                setTouched(true);
              }}
              autoComplete="off"
            />
            <div role="group" aria-label="Filter by type" className="eco-chips">
              {FILTERS.map((f) => (
                <button
                  key={f.label}
                  type="button"
                  className="eco-chip"
                  aria-pressed={filter === f.label}
                  onClick={() => {
                    setFilter(f.label);
                    setTouched(true);
                  }}
                >
                  {f.label}
                </button>
              ))}
            </div>
          </div>

          <div className="eco-frame__body">
            <div ref={resultsRef} className="eco-results">
              <p aria-live="polite" className="eco-count">
                {list.length} {list.length === 1 ? "profile" : "profiles"}
              </p>
              <div
                key={touched ? list.map((p) => p.id).join() : "still"}
                className={`eco-cards${touched ? " is-live" : ""}`}
              >
                {list.map((p, i) => (
                  <button
                    key={p.id}
                    type="button"
                    className="eco-card"
                    aria-pressed={p.id === sel.id}
                    onClick={() => select(p.id)}
                    style={{ "--i": i } as React.CSSProperties}
                  >
                    <span className="eco-card__top">
                      <Avatar profile={p} size={40} />
                      <span className="eco-card__type">{p.type}</span>
                    </span>
                    <span>
                      <span className="eco-card__name">{p.name}</span>
                      <span className="eco-card__niche">{p.niche}</span>
                    </span>
                    <span className="eco-card__foot">
                      <span>{p.country}</span>
                      <span>{p.highlight}</span>
                    </span>
                  </button>
                ))}
              </div>
              {list.length === 0 ? (
                <p className="eco-empty">
                  No profiles match.{" "}
                  <button type="button" className="eco-textbtn" onClick={reset}>
                    Clear search and filters
                  </button>
                </p>
              ) : null}
            </div>

            <aside ref={detailRef} aria-label="Profile detail" className="eco-detail">
              <p className="eco-detail__label">Public profile · Not on MintedScale</p>
              <div key={sel.id} className="eco-detail__swap">
                <div className="eco-detail__who">
                  <Avatar profile={sel} size={64} />
                  <div>
                    <h3>{sel.name}</h3>
                    <p className="eco-detail__kind">
                      {sel.type} · {sel.niche}
                    </p>
                  </div>
                </div>
                <p className="eco-detail__about">{sel.about}</p>
                <dl className="eco-hair eco-stats">
                  {sel.facts.map(([label, value]) => (
                    <div key={label}>
                      <dt>{label}</dt>
                      <dd>{value}</dd>
                    </div>
                  ))}
                </dl>
                <p className="eco-detail__note">
                  Shown as an example of who you could find. {sel.name} is not affiliated with MintedScale.
                </p>
                <a
                  href={sel.source}
                  target="_blank"
                  rel="noopener"
                  className="eco-btn eco-btn--secondary eco-btn--block eco-btn--gold-hover"
                >
                  Source: Wikipedia ↗
                </a>
                <p className="eco-detail__credit">
                  {sel.image.kind === "logo" ? "Logo" : "Photo"}:{" "}
                  {sel.image.kind === "photo" ? `${sel.image.by}, ` : null}
                  {sel.image.licenseUrl ? (
                    <a href={sel.image.licenseUrl} target="_blank" rel="noopener license">
                      {sel.image.license}
                    </a>
                  ) : (
                    sel.image.license.toLowerCase()
                  )}
                  {sel.image.kind === "photo" ? ", cropped" : null}, via{" "}
                  <a href={sel.image.page} target="_blank" rel="noopener">
                    Wikimedia Commons
                  </a>
                </p>
              </div>
            </aside>
          </div>

          <div className="eco-briefs">
            <div className="eco-briefs__head">
              <h3>Open briefs</h3>
              <span>{briefs.length} sample briefs · fictional</span>
            </div>
            {briefs.map((b) => (
              <div key={b.title} className="eco-brief">
                <div className="eco-brief__main">
                  <p>{b.title}</p>
                  <p>Posted by {b.by}</p>
                </div>
                <p className="eco-brief__wants">
                  Looking for <span>{b.wants}</span>
                </p>
                <p className="eco-brief__kind">{b.kind}</p>
                <p className={`eco-brief__budget${b.money ? " eco-brief__budget--money" : ""}`}>{b.budget}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/** Decorative: the name sits right next to it. */
function Avatar({ profile, size }: { profile: Profile; size: 40 | 64 }) {
  return (
    <span
      aria-hidden="true"
      className={`eco-avatar${size === 64 ? " eco-avatar--lg" : ""}${profile.image.kind === "logo" ? " eco-avatar--logo" : ""}`}
    >
      <Image src={profile.image.src} alt="" width={size} height={size} sizes={`${size}px`} />
    </span>
  );
}
