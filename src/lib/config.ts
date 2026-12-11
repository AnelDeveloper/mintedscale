/**
 * Everything that is NOT language: figures, URLs, media slots, proper nouns.
 *
 * Kept out of the translation files on purpose. If a projection or a price
 * lived in both `en.ts` and `bs.ts`, changing one and forgetting the other
 * would quietly show visitors different numbers depending on their language.
 * There is one source for every number.
 *
 * Slots waiting on real material (they render as marked reserved frames, so
 * the layout is already correct):
 *   • media.films        — partner films, once they exist
 */

export const site = {
  name: "MintedScale",
  email: "anel@mintedscale.com",
  established: "Est. MMXXVI",
  founder: "Anel Kujović",
  // The www host, because the apex 308-redirects to it. Canonical links and
  // the share-card URL are built from this, and a scraper that will not follow
  // a redirect for an image would otherwise come away with nothing.
  url: "https://www.mintedscale.com",
  instagram: "https://instagram.com/mintedscale",
  tiktok: "https://tiktok.com/@mintedscale",
  handle: "@mintedscale",
};

/**
 * Share-card and search-result plumbing. Bump `ogVersion` whenever the cards
 * in design/og are re-rendered: the filenames stay stable, and WhatsApp,
 * LinkedIn and Facebook cache a preview by URL, so only a new query string
 * makes them fetch the new image.
 */
export const seo = {
  ogVersion: 2,
  logo: "/logo.png",
  /** Also the source photo for the share cards in design/og. */
  founderPhoto: "/portrait/anel.jpg",
  /** Open Graph wants language_TERRITORY, not the bare ISO code the URLs use. */
  ogLocale: { en: "en_US", bs: "bs_BA" } as Record<string, string>,
};

/**
 * Real prior engagements.
 *
 * Every `logo` path is wired whether or not the file exists yet — a missing
 * file falls back to the initials monogram, so logos can be dropped into
 * public/clients/ at any time without touching code. See the README there.
 *
 * `logoFill` is for artwork that is already a circle or a full-bleed tile: it
 * fills the frame edge to edge instead of sitting padded on a bone backing,
 * which would otherwise put a second ring around a logo that has its own.
 *
 * What was delivered for each lives in the dictionaries (`work.items[].built`)
 * because it is prose and has to translate.
 *
 * TO ADD: `built` — the two or three things you actually delivered for each.
 * Leave it empty and the panel simply omits that block rather than showing a
 * gap, so nothing here ever claims work that wasn't done.
 */
export const clients = [
  {
    key: "accelit",
    logoFill: false,
    label: "Accelit IT",
    initials: "AC",
    logo: "/clients/accelit-256px.png",
    href: "https://accelit.com.au",
    domain: "accelit.com.au",
  },
  {
    key: "puzzlit",
    logoFill: false,
    label: "Puzzles IT",
    initials: "PZ",
    logo: "/clients/puzzles-it.svg",
    href: "https://www.puzzlitapp.com",
    domain: "puzzlitapp.com",
  },
  {
    key: "tdt",
    logoFill: false,
    label: "TDT Training",
    initials: "TD",
    logo: "/clients/tdt-planner.png",
    href: "https://transportdrivertraining.com.au",
    domain: "transportdrivertraining.com.au",
  },
  {
    key: "nwar",
    logoFill: true,
    label: "Nationwide Appliance Repairs",
    initials: "NW",
    logo: "/clients/nwar_.jpg",
    href: "https://nationwideappliancerepairs.com.au",
    domain: "nationwideappliancerepairs.com.au",
  },
];

export const media = {
  /**
   * The intro film, under the headline. Drop the file in /public/videos and
   * point `src` at it ("/videos/intro.mp4"); a still from it in `poster`
   * keeps the frame from flashing black before the first frame decodes.
   * Empty, it renders as a reserved frame at exactly the right size.
   */
  heroVideo: {
    src: "/videos/how-the-mint-works.mp4",
    poster: "/videos/how-the-mint-works.jpg",
    duration: "2:50",
    /** The same facts in the forms search engines want (VideoObject, sitemap). */
    seconds: 170,
    isoDuration: "PT2M50S",
    width: 1920,
    height: 1080,
    uploaded: "2026-11-13T12:00:00+01:00",
    /** The film is narrated in Bosnian, whichever page it sits on. */
    language: "bs",
    /**
     * Subtitle tracks (WebVTT). The SRT twins for uploading to YouTube,
     * TikTok and the like live in design-assets/subtitles. Both were
     * transcribed from the film and translated by hand, cue by cue.
     */
    captions: [
      { src: "/videos/how-the-mint-works.en.vtt", srclang: "en", label: "English" },
      { src: "/videos/how-the-mint-works.bs.vtt", srclang: "bs", label: "Bosanski" },
    ],
  },
  engineVideo: { src: "/engine/engine-demo.mp4", poster: "/engine/engine-demo-poster.jpg" },
  /** Screens from the real product, shown under the AI system section. */
  engineShots: [
    { key: "dashboard", src: "/engine/app-dashboard.jpg" },
    { key: "plan", src: "/engine/app-plan.jpg" },
    { key: "agents", src: "/engine/app-agents.jpg" },
    { key: "tracker", src: "/engine/app-tracker.jpg" },
  ],
  /**
   * Partner frames. A frame with a `partner` becomes a card that opens the
   * product built with them, in a new tab; a frame without one stays reserved
   * ("Are you next?"). Only list products MintedScale actually built.
   */
  films: [
    {
      id: "joker",
      src: "",
      poster: "",
      partner: {
        name: "Aleksandar “Joker” Ilić",
        product: "Joker Akademija",
        href: "https://app.jokermma.com/",
        image: "/partners/joker.webp",
        avatar: "/partners/joker-avatar.webp",
      },
    },
    {
      id: "mario",
      src: "",
      poster: "",
      partner: {
        name: "Mario Mandarić",
        product: "Mandarić Food Cost",
        href: "https://app.mandaricmario.com/",
        // Photo: Wikimedia Commons, "Mario Mandaric u Noelu.jpg", CC0.
        image: "/partners/mario.webp",
        avatar: "/partners/mario-avatar.webp",
      },
    },
    { id: "v3", src: "", poster: "" },
  ] as Film[],
};

export type Partner = {
  name: string;
  product: string;
  href: string;
  /** 9:16 portrait for the partner card. */
  image: string;
  /** Small square face crop for the hero pill. */
  avatar: string;
};
export type Film = { id: string; src: string; poster: string; partner?: Partner };

export const calculator = {
  defaults: { followers: 250_000, engagement: 3.5, price: 125 },
  bounds: {
    followers: { min: 5_000, max: 3_000_000, step: 5_000 },
    engagement: { min: 0.5, max: 12, step: 0.1 },
    price: { min: 19, max: 999, step: 10 },
  },
  /** Share of the *engaged* audience that buys across a full launch sequence. */
  launchConversion: 0.08,
  /** Launches plus retention over the first year. */
  yearMultiple: 3.4,
};

/** The creator the hero illustrates with. Same model as the calculator. */
export const heroSample = { followers: 250_000, engagement: 3, price: 125 };

/**
 * Per-concept figures. Conversion is set per concept because a €890 cohort
 * does not convert like an €89 product.
 */
export const conceptData = [
  {
    ref: "01",
    platform: "Instagram",
    followers: "~400K",
    brand: "VESSEL",
    projection: { audience: 400_000, engagement: 3.5, conversion: 0.08, price: 89 },
    ladderPrices: [29, 89, 240],
  },
  {
    ref: "02",
    platform: "TikTok",
    followers: "~1M",
    brand: "LEDGERHOUSE",
    projection: { audience: 1_000_000, engagement: 4, conversion: 0.008, price: 890 },
    ladderPrices: [49, 890, 4800],
  },
  {
    ref: "03",
    platform: "YouTube",
    followers: "~600K",
    brand: "ATELIER SD",
    projection: { audience: 600_000, engagement: 2.5, conversion: 0.04, price: 340 },
    ladderPrices: [60, 340, 1200],
  },
];

export const platforms = ["Instagram", "TikTok", "YouTube", "X", "Twitch", "Other"];

export const navTargets = ["#work", "#method", "#engine", "#calculator", "#concepts"];

/**
 * The people a creator works with. Roles and blurbs are translated in the
 * dictionaries under `team.people`, keyed by `id`. A person with no `photo`
 * gets a monogram tile until one is added: drop the file in public/team and
 * set the path.
 */
export type TeamMember = {
  /** Key into the dictionaries' `team.people`. */
  id: "anel" | "aldin";
  name: string;
  initials: string;
  /** Square photo in public/team; empty for the monogram tile. */
  photo: string;
};

export const team: TeamMember[] = [
  { id: "anel", name: "Anel Kujović", initials: "AK", photo: "/team/anel-portrait.webp" },
  { id: "aldin", name: "Aldin Lačević", initials: "AL", photo: "/team/aldin.webp" },
];
