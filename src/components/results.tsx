import type { Dictionary } from "@/lib/i18n";

/**
 * Our own Instagram numbers, with the dashboard screenshot as the source. To
 * update: replace the image and the figures and date in both dictionaries together.
 */
export function Results({ t }: { t: Dictionary }) {
  const r = t.results;
  return (
    <section className="sec proof" id="results">
      <div>
        <h2>{r.title}</h2>
        <p className="big">{r.lead}</p>
        <p className="hint">{r.note}</p>
      </div>
      <img src="/results/instagram-2026-12.png" width={1400} height={680} alt={r.alt} loading="lazy" />
    </section>
  );
}
