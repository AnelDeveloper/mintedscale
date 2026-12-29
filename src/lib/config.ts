/**
 * Everything that is NOT language: URLs, media, proper nouns. Kept out of the
 * translation files so there is one source for each fact.
 */

export const site = {
  name: "MintedScale",
  email: "mintedscale@gmail.com",
  // The www host, because the apex redirects to it. Canonical links and the
  // share-card URL are built from this, and some scrapers will not follow a
  // redirect for an image.
  url: "https://www.mintedscale.com",
  instagram: "https://instagram.com/mintedscale",
  tiktok: "https://tiktok.com/@mintedscale",
};

/**
 * Bump `ogVersion` whenever the cards in design/og are re-rendered: WhatsApp,
 * LinkedIn and Facebook cache a preview by URL, so only a new query string
 * makes them fetch the new image.
 */
export const seo = {
  ogVersion: 4,
  logo: "/logo.png",
  /** Open Graph wants language_TERRITORY, not the bare ISO code the URLs use. */
  ogLocale: { en: "en_US", bs: "bs_BA" } as Record<string, string>,
};

export type Theme = "mint" | "dark";
/** The page background of each theme, for the browser bar. Matches `--bg` in globals.css. */
export const themeColors: Record<Theme, string> = { mint: "#d8f5e7", dark: "#06302b" };

/** People whose app we built. Only list products MintedScale actually made. */
export const partners = [
  {
    key: "joker",
    name: "Aleksandar “Joker” Ilić",
    app: "Joker Akademija",
    href: "https://app.jokermma.com/",
    photo: "/partners/joker.webp",
    icon: "/apps/joker.png",
  },
  {
    key: "mario",
    name: "Mario Mandarić",
    app: "Mandarić Food Cost",
    href: "https://app.mandaricmario.com/",
    // Photo: Wikimedia Commons, "Mario Mandaric u Noelu.jpg", CC0.
    photo: "/partners/mario.webp",
    icon: "/apps/mario.png",
  },
] as const;

/**
 * Companies we built for. What was delivered is in the dictionaries under
 * `clients.built`, by `key`. `logoFill` is for artwork that is already a circle
 * or a full tile, so it fills the frame instead of sitting padded on white.
 */
export const clients = [
  {
    key: "accelit",
    label: "Accelit IT",
    logo: "/clients/accelit-256px.png",
    logoFill: false,
    href: "https://accelit.com.au",
  },
  {
    key: "puzzlit",
    label: "Puzzles IT",
    logo: "/clients/puzzles-it.svg",
    logoFill: false,
    href: "https://www.puzzlitapp.com",
  },
  {
    key: "tdt",
    label: "TDT Training",
    logo: "/clients/tdt-planner.png",
    logoFill: false,
    href: "https://transportdrivertraining.com.au",
  },
  {
    key: "nwar",
    label: "Nationwide Appliance Repairs",
    logo: "/clients/nwar_.jpg",
    logoFill: true,
    href: "https://nationwideappliancerepairs.com.au",
  },
] as const;

/** Roles are in the dictionaries under `contact.roles`, by `id`. */
export const team = [
  { id: "anel", name: "Anel Kujović", photo: "/team/anel-portrait.webp" },
  { id: "aldin", name: "Aldin Lačević", photo: "/team/aldin.webp" },
] as const;

/** What a visitor can tick in the form. Labels are in `console.services`. */
export const services = ["video", "website", "app", "software"] as const;
export type Service = (typeof services)[number];
