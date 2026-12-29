/**
 * Icon markup, drawn on a 24x24 grid. Classes inside (`a`, `m`, `ln`) are hooks
 * for the "who does what" sequence in globals.css.
 */
const ICONS = {
  tiktok:
    '<path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z"/>',
  instagram:
    '<rect x="3" y="3" width="18" height="18" rx="5.2"/><circle cx="12" cy="12" r="4.2"/><path d="M17 7h.01"/>',
  moon: '<path d="M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5z"/>',
  sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2.5v2M12 19.5v2M2.5 12h2M19.5 12h2M5.3 5.3l1.4 1.4M17.3 17.3l1.4 1.4M5.3 18.7l1.4-1.4M17.3 6.7l1.4-1.4"/>',
  web: '<rect x="3" y="4.5" width="18" height="15" rx="3"/><path d="M3 9.5h18M6.5 7h.01M9 7h.01"/>',
  dash: '<rect x="3.5" y="3.5" width="7" height="9" rx="2"/><rect x="13.5" y="3.5" width="7" height="5" rx="2"/><rect x="13.5" y="11.5" width="7" height="9" rx="2"/><rect x="3.5" y="15.5" width="7" height="5" rx="2"/>',
  phone: '<rect x="6.5" y="2.5" width="11" height="19" rx="3"/><path d="M11 18.5h2"/>',
  chat: '<path d="M20.5 11.5a8 8 0 0 1-11.8 7L4 20l1.4-4.3A8 8 0 1 1 20.5 11.5zM9 11.5h.01M12.5 11.5h.01M16 11.5h.01"/>',
  "job-say":
    '<path d="M4 6.5A2.5 2.5 0 0 1 6.5 4h11A2.5 2.5 0 0 1 20 6.5v7a2.5 2.5 0 0 1-2.5 2.5H11l-4.5 3.5V16A2.5 2.5 0 0 1 4 13.5z"/><path d="M8 8.5h8M8 12h5"/>',
  "job-approve": '<path class="a ln" style="--k:drw" pathLength="1" d="M6.5 12.5l3.7 3.7 7.3-8"/>',
  "job-film":
    '<rect x="2.5" y="7" width="13" height="10.5" rx="2.6"/><path d="M15.5 11.2l5.5-2.7v7.5l-5.5-2.7"/><circle class="a rec" style="--k:blk" cx="6.4" cy="10.6" r="1.5"/>',
  "job-edit":
    '<g class="m vb" style="--k:sn1"><circle cx="6" cy="6.8" r="2.7"/><path d="M8.3 8.3L20.5 16.8"/></g><g class="m vb" style="--k:sn2"><circle cx="6" cy="17.2" r="2.7"/><path d="M8.3 15.7L20.5 7.2"/></g>',
  "job-publish":
    '<g class="a" style="--k:fly"><path d="M20.5 3.5L3.5 10.3l6.7 2.7 2.7 6.7z"/><path d="M10.2 13L20.5 3.5"/></g>',
  "job-profiles":
    '<circle class="a" cx="12" cy="12" r="3.5"/><path class="a ln" style="--k:drw;--e:.15s" pathLength="1" d="M15.5 8.5v4.6a2.5 2.5 0 0 0 5 0V12a8.5 8.5 0 1 0-3.3 6.7"/>',
  "job-website":
    '<rect x="3" y="4.5" width="18" height="15" rx="3"/><path d="M3 9.5h18M6.5 7h.01M9 7h.01"/><path class="a ln" style="--k:drw" pathLength="1" d="M7 13h10"/><path class="a ln" style="--k:drw;--e:.15s" pathLength="1" d="M7 16h6"/>',
  "job-app":
    '<rect x="6.5" y="2.5" width="11" height="19" rx="3"/><path d="M11 18.5h2"/><rect class="a" x="9.3" y="5.8" width="5.4" height="4.2" rx="1.1"/><path class="a ln" style="--k:drw;--e:.15s" pathLength="1" d="M9.5 13.2h5"/>',
  "job-software":
    '<rect class="a" x="3.5" y="3.5" width="7" height="9" rx="2"/><rect class="a" style="--e:.1s" x="13.5" y="3.5" width="7" height="5" rx="2"/><rect class="a" style="--e:.3s" x="13.5" y="11.5" width="7" height="9" rx="2"/><rect class="a" style="--e:.2s" x="3.5" y="15.5" width="7" height="5" rx="2"/>',
  "job-ai":
    '<path d="M20.5 11.5a8 8 0 0 1-11.8 7L4 20l1.4-4.3A8 8 0 1 1 20.5 11.5z"/><path class="a ln" style="--k:drw;--e:.1s" pathLength="1" d="M8.9 11.7l2.4 2.4 4.2-4.6"/>',
  "job-care":
    '<g class="m" style="--k:spn"><path d="M19.5 12a7.5 7.5 0 0 1-13.2 4.9M4.5 12a7.5 7.5 0 0 1 13.2-4.9"/><path d="M18.2 3.3v4.2H14M5.8 20.7v-4.2H10"/></g>',
  "crew-design":
    '<path d="M4 20l1.2-4.9L16.4 3.9a2 2 0 0 1 2.8 0l.9.9a2 2 0 0 1 0 2.8L8.9 18.8z"/><path d="M14.3 6l3.7 3.7"/>',
  "crew-research": '<circle cx="10.5" cy="10.5" r="6.3"/><path d="M15.2 15.2l5.3 5.3"/>',
  "crew-testing":
    '<path d="M12 3l7.5 2.8v5.7c0 4.5-3.1 7.8-7.5 9.5-4.4-1.7-7.5-5-7.5-9.5V5.8z"/><path d="M8.6 12l2.4 2.4 4.4-4.7"/>',
} as const;

export type IconName = keyof typeof ICONS;

export function Icon({ name, className }: { name: IconName; className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      aria-hidden="true"
      dangerouslySetInnerHTML={{ __html: ICONS[name] }}
    />
  );
}

/** The Instagram gradient, referenced by `.tile .ig`. Rendered once per page. */
export function IconDefs() {
  return (
    <svg width="0" height="0" style={{ position: "absolute" }} aria-hidden="true">
      <defs>
        <linearGradient id="igg" gradientUnits="userSpaceOnUse" x1="3" y1="21" x2="21" y2="3">
          <stop stopColor="#fdb044" />
          <stop offset=".5" stopColor="#ee2a55" />
          <stop offset="1" stopColor="#8a35c9" />
        </linearGradient>
      </defs>
    </svg>
  );
}

export function LogoMark() {
  return (
    <svg viewBox="0 0 36 36" aria-hidden="true">
      <rect width="36" height="36" rx="10" fill="var(--btn)" />
      <path
        d="M8.5 26.5V17l6.5 6.5L27.5 9.5v17"
        fill="none"
        stroke="var(--btnfg)"
        strokeWidth="4.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
