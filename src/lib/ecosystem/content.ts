/**
 * Data for the ecosystem homepage (design_handoff_mintedscale_homepage).
 *
 * House rule: nothing here claims a result that has not happened. Facts about
 * Joker come from jokermma.com and facts about the collection from THE ODDS'
 * own collection page; the page states plainly that the collection and the
 * partnership are theirs, not MintedScale's.
 *
 * Platform profiles are real public figures and brands, shown with sourced
 * facts and a clear "not affiliated" label. Platform briefs are FICTIONAL
 * and labelled as such: never put a real name on an invented deal.
 */

export const links = {
  jokerSite: "https://www.jokermma.com/",
  jokerApp: "https://app.jokermma.com/",
  oddsCollab: "https://www.theoddsfashion.com/collections/the-odds-x-joker",
};

export const nav = [
  { label: "Platform", href: "#platform" },
  { label: "Studio", href: "#studio" },
  { label: "Athletes & creators", href: "#talent" },
  { label: "Brands", href: "#brands" },
  { label: "Case study", href: "#case" },
] as const;

/* ---------- Contact paths ---------- */

export type PathKey = "talent" | "brands" | "business";

export const paths: Record<PathKey, { kicker: string; title: string; link: string; subject: string }> = {
  talent: {
    kicker: "For athletes & creators",
    title: "Build your digital ecosystem.",
    link: "your profile or channel",
    subject: "Athletes & creators: build my digital ecosystem",
  },
  brands: {
    kicker: "For brands",
    title: "Find your next partnership.",
    link: "your brand site",
    subject: "Brands: find our next partnership",
  },
  business: {
    kicker: "For businesses",
    title: "Build your next digital product.",
    link: "your company site",
    subject: "Studio: build our next digital product",
  },
};

export const isPathKey = (value: unknown): value is PathKey =>
  value === "talent" || value === "brands" || value === "business";

/* ---------- Platform preview: real public profiles ---------- */

export type ProfileType = "Athlete" | "Creator" | "Influencer" | "Brand";

/**
 * Real athletes and creators from the region (Bosnia and Herzegovina, Serbia,
 * Croatia, Slovenia) and real brands, shown to illustrate discovery. They are
 * NOT on MintedScale and have not endorsed it, and the page says so on the
 * frame and on every profile. Every fact below is taken from the subject's
 * English Wikipedia page (checked 8 December 2026) and nothing is added:
 * no follower counts we cannot source, no "open to", no invented deals.
 * Re-check before publishing; careers move (Džeko and Dončić both changed
 * teams in the last two years).
 */
export type Profile = {
  id: string;
  name: string;
  type: ProfileType;
  niche: string;
  country: string;
  /** One short, sourced highlight for the card. */
  highlight: string;
  about: string;
  facts: [label: string, value: string][];
  image: ProfileImage;
  source: string;
};

/**
 * Every picture is a freely licensed file from Wikimedia Commons, cropped to a
 * square (logos are only placed on a background). The credit is shown in the
 * profile detail, as the licences require. People's photos are portraits from
 * their Commons pages; Gymshark has no free logo, so it shows its head office.
 */
export type ProfileImage = {
  src: string;
  kind: "photo" | "logo";
  by: string;
  license: string;
  /** Absent for public-domain files. */
  licenseUrl?: string;
  /** The file's Commons page. */
  page: string;
};

const wiki = (title: string) => `https://en.wikipedia.org/wiki/${title}`;
const commons = (file: string) => `https://commons.wikimedia.org/wiki/File:${file}`;

export const profiles: Profile[] = [
  { id: "tuka", name: "Amel Tuka", type: "Athlete", niche: "800 m runner", country: "BiH", highlight: "Worlds silver", about: "Middle-distance runner who won Bosnia and Herzegovina’s first medal at a major athletics championship: bronze at the 2015 World Championships, then silver in 2019.", facts: [["Event", "800 m"], ["World Champs", "Silver 2019"], ["Country", "BiH"]], image: { src: "/work/platform/tuka.webp", kind: "photo", by: "Bob Ramsak", license: "CC BY-SA 4.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/", page: commons("Amel_Tuka_at_the_2020_PSD_Bank_Meeting_in_Dusseldorf.jpg") }, source: wiki("Amel_Tuka") },
  { id: "pudar", name: "Lana Pudar", type: "Athlete", niche: "Swimmer, butterfly", country: "BiH", highlight: "European gold", about: "Butterfly specialist and national record holder in all six butterfly events. European champion in the 200 m butterfly in 2022; swam at the 2020 and 2024 Olympics.", facts: [["Event", "Butterfly"], ["Europeans", "Gold 2022"], ["Country", "BiH"]], image: { src: "/work/platform/pudar.webp", kind: "photo", by: "Stockholm Environment Institute", license: "CC BY 3.0", licenseUrl: "https://creativecommons.org/licenses/by/3.0/", page: commons("Lana_Pudar.png") }, source: wiki("Lana_Pudar") },
  { id: "dzeko", name: "Edin Džeko", type: "Athlete", niche: "Footballer, Schalke 04", country: "BiH", highlight: "BiH top scorer", about: "Striker and the all-time top scorer and most-capped player of the Bosnia and Herzegovina national team, with more than 450 career goals.", facts: [["Club", "Schalke 04"], ["Career goals", "450+"], ["Country", "BiH"]], image: { src: "/work/platform/dzeko.webp", kind: "photo", by: "Ailura", license: "CC BY-SA 3.0 AT", licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/at/deed.en", page: commons("20150331_2026_AUT_BIH_2177_Edin_D%C5%BEeko_(cropped).jpg") }, source: wiki("Edin_D%C5%BEeko") },
  { id: "nurkic", name: "Jusuf Nurkić", type: "Athlete", niche: "Basketball, Utah Jazz", country: "BiH", highlight: "NBA player", about: "Plays for the Utah Jazz in the NBA and for the Bosnia and Herzegovina national team. Drafted 16th overall in 2014; has also played for Denver, Portland, Phoenix and Charlotte.", facts: [["Team", "Utah Jazz"], ["NBA draft", "No. 16, 2014"], ["Country", "BiH"]], image: { src: "/work/platform/nurkic.webp", kind: "photo", by: "Erik Drost", license: "CC BY 2.0", licenseUrl: "https://creativecommons.org/licenses/by/2.0/", page: commons("Jusuf_Nurki%C4%87_2021.jpg") }, source: wiki("Jusuf_Nurki%C4%87") },
  { id: "jokic", name: "Nikola Jokić", type: "Athlete", niche: "Basketball, Denver Nuggets", country: "Serbia", highlight: "3× NBA MVP", about: "Center for the Denver Nuggets, nicknamed “Joker”. Three-time NBA Most Valuable Player and eight-time All-Star; won Olympic silver in 2016 and bronze in 2024 with Serbia.", facts: [["Team", "Denver Nuggets"], ["NBA MVP", "3 times"], ["Country", "Serbia"]], image: { src: "/work/platform/jokic.webp", kind: "photo", by: "All-Pro Reels", license: "CC BY-SA 2.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/2.0/", page: commons("Nikola_Jokic_free_throw_(cropped).jpg") }, source: wiki("Nikola_Joki%C4%87") },
  { id: "djokovic", name: "Novak Djokovic", type: "Athlete", niche: "Tennis", country: "Serbia", highlight: "24 majors", about: "A record 24 major titles and a record 428 weeks as world No. 1, plus an Olympic gold medal.", facts: [["Majors", "24"], ["Weeks at No. 1", "428"], ["Country", "Serbia"]], image: { src: "/work/platform/djokovic.webp", kind: "photo", by: "Andymiah", license: "CC BY-SA 4.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/", page: commons("Novak_Djokovic_Paris_2024_Olympic_Games_(cropped).jpg") }, source: wiki("Novak_Djokovic") },
  { id: "spanovic", name: "Ivana Španović", type: "Athlete", niche: "Long jumper", country: "Serbia", highlight: "World champion", about: "Long and triple jumper. 2023 World champion, two-time World indoor champion and two-time European champion; in 2013 she became the first Serbian track and field athlete to win a World Championships medal.", facts: [["Event", "Long jump"], ["World title", "2023"], ["Country", "Serbia"]], image: { src: "/work/platform/spanovic.webp", kind: "photo", by: "Sandro Halank", license: "CC BY-SA 4.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/", page: commons("2022-08-18_European_Championships_2022_%E2%80%93_Women%27s_Long_Jump_by_Sandro_Halank%E2%80%93011.jpg") }, source: wiki("Ivana_%C5%A0panovi%C4%87") },
  { id: "modric", name: "Luka Modrić", type: "Athlete", niche: "Footballer, AC Milan", country: "Croatia", highlight: "34 trophies", about: "Central midfielder for AC Milan and captain of Croatia. Widely regarded as one of the greatest midfielders of all time, and the most decorated Croatian player, with 34 major trophies.", facts: [["Club", "AC Milan"], ["Croatia", "Captain"], ["Major trophies", "34"]], image: { src: "/work/platform/modric.webp", kind: "photo", by: "Bryan Berlin", license: "CC BY-SA 4.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/", page: commons("Luka_Modric_Croatia_v_Portugal_2_July_2026-055.jpg") }, source: wiki("Luka_Modri%C4%87") },
  { id: "doncic", name: "Luka Dončić", type: "Athlete", niche: "Basketball, LA Lakers", country: "Slovenia", highlight: "6× All-Star", about: "Plays for the Los Angeles Lakers and the Slovenian national team. Nicknamed “Luka Magic”; six-time NBA All-Star and All-NBA First Team.", facts: [["Team", "LA Lakers"], ["NBA All-Star", "6 times"], ["Country", "Slovenia"]], image: { src: "/work/platform/doncic.webp", kind: "photo", by: "U.S. Embassy Ljubljana", license: "Public domain", page: commons("Luka_Don%C4%8Di%C4%87_and_Marines,_2026_(cropped).jpg") }, source: wiki("Luka_Don%C4%8Di%C4%87") },
  { id: "garnbret", name: "Janja Garnbret", type: "Athlete", niche: "Sport climber", country: "Slovenia", highlight: "2× Olympic gold", about: "Widely regarded as the greatest competition climber of all time, and the first woman to win Olympic gold in climbing. She defended the title in 2024.", facts: [["Discipline", "Lead, boulder"], ["Olympic gold", "2021, 2024"], ["Country", "Slovenia"]], image: { src: "/work/platform/garnbret.webp", kind: "photo", by: "Henning Schlottmann", license: "CC BY-SA 4.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/", page: commons("Janja_Garnbret_2017_(cropped).jpg") }, source: wiki("Janja_Garnbret") },
  { id: "pogacar", name: "Tadej Pogačar", type: "Athlete", niche: "Road cyclist", country: "Slovenia", highlight: "5× Tour winner", about: "Rides for UAE Team Emirates XRG. Has won five Tours de France (2020, 2021, 2024, 2025, 2026), the 2024 Giro d’Italia and the World Championship road race twice.", facts: [["Team", "UAE Team Emirates XRG"], ["Tours de France", "5"], ["Country", "Slovenia"]], image: { src: "/work/platform/pogacar.webp", kind: "photo", by: "Petar Milošević", license: "CC BY-SA 4.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/", page: commons("2022_Tour_of_Slovenia_(Stage_3,_Tadej_Poga%C4%8Dar_celebrating_victory_on_Celje_Castle_v2).jpg") }, source: wiki("Tadej_Poga%C4%8Dar") },
  { id: "kalinic", name: "Tamara Kalinić", type: "Influencer", niche: "Fashion, YouTube", country: "Serbia", highlight: "1.5M+ Instagram", about: "Fashion blogger and YouTuber, born in Sarajevo and raised in Novi Sad. Started her blog Glam & Glitter in 2011; her YouTube videos had passed 100 million views by 2024, and she appears at the Paris, London, Milan and New York fashion weeks.", facts: [["Platforms", "YouTube, Instagram"], ["Instagram", "1.5M+"], ["Country", "Serbia"]], image: { src: "/work/platform/kalinic.webp", kind: "photo", by: "LucaFazPhoto", license: "CC BY-SA 4.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/", page: commons("Tamara_Kalinic_at_82nd_Venice_International_Film_Festival-2.jpg") }, source: wiki("Tamara_Kalinic") },
  { id: "vreco", name: "Mario Vrećo", type: "Influencer", niche: "Comedy, YouTube", country: "Serbia", highlight: "Model, YouTuber", about: "YouTuber, model and actor known for sarcastic, parodic commentary on bad behaviour in society. Has modelled for brands including Coca-Cola, Converse, Doritos and Old Spice.", facts: [["Platform", "YouTube"], ["Style", "Parody"], ["Country", "Serbia"]], image: { src: "/work/platform/vreco.webp", kind: "photo", by: "Jelesije I", license: "CC0", licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/", page: commons("Mario_Vreco.jpg") }, source: wiki("Mario_Vre%C4%87o") },
  { id: "bakaprase", name: "Baka Prase", type: "Creator", niche: "Gaming, YouTube", country: "Serbia", highlight: "Ex-LoL pro", about: "Bogdan Ilić: streamer, entertainer and musician, and a former professional League of Legends player. Released the album Institucija in 2018 and starred in the 2019 film Ideš? Idem!", facts: [["Real name", "Bogdan Ilić"], ["Known for", "Gaming, music"], ["Country", "Serbia"]], image: { src: "/work/platform/bakaprase.webp", kind: "photo", by: "Dejan Dimić", license: "CC BY-SA 3.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/", page: commons("Baka_Prase_(2018).jpg") }, source: wiki("Baka_Prase") },
  { id: "agadmator", name: "Agadmator", type: "Creator", niche: "Chess, YouTube", country: "Croatia", highlight: "1M+ subscribers", about: "Antonio Radić runs one of the most popular chess channels on YouTube, analysing one game per video. In 2021 he became the first chess creator to pass a million subscribers.", facts: [["Real name", "Antonio Radić"], ["Platform", "YouTube"], ["Country", "Croatia"]], image: { src: "/work/platform/agadmator.webp", kind: "photo", by: "Antonio Radić", license: "CC BY-SA 3.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/", page: commons("Agadmator.jpg") }, source: wiki("Agadmator") },
  { id: "slakonja", name: "Klemen Slakonja", type: "Creator", niche: "Comedy sketches", country: "Slovenia", highlight: "Eurovision 2025", about: "Actor, singer and comedian known for sketch music videos and impersonations, from Slavoj Žižek to Pope Francis. Represented Slovenia at Eurovision 2025.", facts: [["Known for", "Impersonations"], ["Eurovision", "2025"], ["Country", "Slovenia"]], image: { src: "/work/platform/slakonja.webp", kind: "photo", by: "Pedro J Pacheco", license: "CC BY-SA 4.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/", page: commons("PrepartyES-_Klemen_02_(portrait).jpeg") }, source: wiki("Klemen_Slakonja") },
  { id: "redbull", name: "Red Bull", type: "Brand", niche: "Energy drinks", country: "Austria", highlight: "Since 1987", about: "Energy drink that built its name through extreme sports and events rather than traditional advertising.", facts: [["Category", "Energy drinks"], ["Launched", "1987"], ["Country", "Austria"]], image: { src: "/work/platform/redbull.webp", kind: "logo", by: "Red Bull GmbH", license: "Public domain", page: commons("Logo_of_Red_bull.svg") }, source: wiki("Red_Bull") },
  { id: "gymshark", name: "Gymshark", type: "Brand", niche: "Fitness apparel", country: "UK", highlight: "Since 2012", about: "Fitness apparel brand started in a garage in 2012 and grown online, with more than 18 million social media followers as of 2025.", facts: [["Category", "Fitness apparel"], ["Founded", "2012"], ["HQ", "Solihull, UK"]], image: { src: "/work/platform/gymshark.webp", kind: "photo", by: "daylon", license: "CC BY-SA 4.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/", page: commons("Gymshark_Office_Blythe_Valley.jpg") }, source: wiki("Gymshark") },
  { id: "nike", name: "Nike", type: "Brand", niche: "Sportswear", country: "USA", highlight: "Since 1964", about: "The world’s largest supplier of athletic shoes and apparel, and a sponsor of many of the best-known athletes and teams.", facts: [["Category", "Sportswear"], ["Founded", "1964"], ["HQ", "Beaverton, US"]], image: { src: "/work/platform/nike.webp", kind: "logo", by: "Nike", license: "Public domain", page: commons("Logo_NIKE.svg") }, source: wiki("Nike,_Inc.") },
  { id: "adidas", name: "Adidas", type: "Brand", niche: "Sportswear", country: "Germany", highlight: "Since 1949", about: "Europe’s largest sportswear maker, with a long history of sponsoring athletes and the FIFA World Cup.", facts: [["Category", "Sportswear"], ["Revenue 2024", "€23bn"], ["Country", "Germany"]], image: { src: "/work/platform/adidas.webp", kind: "logo", by: "Adidas", license: "Public domain", page: commons("Adidas_2022_logo.svg") }, source: wiki("Adidas") },
];

export const firstProfileId = "tuka";

export type Brief = {
  title: string;
  by: string;
  wants: string;
  kind: string;
  budget: string;
  /** Money figures are the only thing on the page set in Money green. */
  money: boolean;
};

export const briefs: Brief[] = [
  { title: "Trail season ambassador", by: "Northfold", wants: "Athletes", kind: "Long-term partnership", budget: "€6–9k", money: true },
  { title: "Six-part breakfast recipe series", by: "Halden Oats", wants: "Creators", kind: "Campaign", budget: "€3–5k", money: true },
  { title: "Co-designed mug collection", by: "Kiln & Co.", wants: "Creators, influencers", kind: "Co-branded collection", budget: "Revenue share", money: false },
  { title: "Equipment partner for a coaching app", by: "Sami Tarro", wants: "Brands", kind: "Long-term partnership", budget: "Open", money: false },
  { title: "Season kit, designed with a rider", by: "Pell Mell Cycling", wants: "Athletes", kind: "Co-branded collection", budget: "€4–7k", money: true },
  { title: "Race-week content with an endurance athlete", by: "Vela Hydration", wants: "Athletes", kind: "Campaign", budget: "€2–3k", money: true },
];
