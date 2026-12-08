import Image from "next/image";
import { site } from "@/lib/config";
import { links } from "@/lib/ecosystem/content";
import { Coin, Wordmark, contactHref } from "./eco-brand";

/* ---------- 01 Hero ---------- */

export function EcoHero() {
  return (
    <section className="eco-hero" aria-labelledby="eco-hero-title">
      <div className="eco-wrap">
        <p className="eco-eyebrow">Athletes · Creators · Influencers · Brands</p>
        <h1 id="eco-hero-title" className="eco-h1">
          <span className="eco-h1__line eco-h1__line--start">
            Athletes &amp;
            <br />
            influencers
          </span>
          <span className="eco-h1__meets-row">
            <span aria-hidden="true" className="eco-h1__rule eco-h1__rule--a" />
            <span className="eco-h1__meets eco-serif">meet</span>
            <span aria-hidden="true" className="eco-h1__rule eco-h1__rule--b" />
          </span>
          <span className="eco-h1__line eco-h1__line--end">Brands.</span>
        </h1>
        <div className="eco-hero__foot">
          <p className="eco-lead">
            We connect athletes, creators and influencers with brands, and brands with them. Then our
            Studio builds the apps and products that come out of it.
          </p>
          <div className="eco-actions">
            <a href="#platform" className="eco-btn eco-btn--primary">
              Explore the Platform
            </a>
            <a href="#studio" className="eco-btn eco-btn--secondary">
              Build With Our Studio
            </a>
          </div>
        </div>
        <div className="eco-media eco-hero__media">
          <Image
            src="/work/editorial/hero.webp"
            alt="Sprinters driving out of the start of a race, in black and white."
            fill
            priority
            sizes="(min-width: 1320px) 1192px, 92vw"
          />
        </div>
      </div>
    </section>
  );
}

/* ---------- 02 What we do ---------- */

const platformList = [
  "Discover athletes and creators",
  "Discover relevant brands",
  "Find partnership opportunities",
  "Create collaborations",
  "Manage campaigns",
  "Build long-term relationships",
];

const studioList = [
  "Custom mobile apps",
  "Athlete and creator apps",
  "Membership platforms",
  "AI-powered applications",
  "Web platforms and SaaS",
  "Digital ecosystems for brands",
];

export function EcoWhat() {
  return (
    <section id="what" className="eco-section eco-ruled" aria-labelledby="eco-what-title">
      <div className="eco-wrap">
        <p className="eco-eyebrow">What we do</p>
        <h2 id="eco-what-title" className="eco-h2">
          Two divisions. One company.
        </h2>
        <div className="eco-hair eco-divisions">
          <article className="eco-panel">
            <div className="eco-panel__meta">
              <span>01 — Platform</span>
              <span>The main product</span>
            </div>
            <h3>MintedScale Platform</h3>
            <p className="eco-panel__sub">Connecting talent with brands.</p>
            <ul className="eco-panel__list">
              {platformList.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <a href="#platform" className="eco-link">
              Explore the Platform →
            </a>
          </article>
          <article className="eco-panel">
            <div className="eco-panel__meta">
              <span>02 — Studio</span>
              <span>Proven work</span>
            </div>
            <h3>MintedScale Studio</h3>
            <p className="eco-panel__sub">Building digital products for ambitious people and businesses.</p>
            <ul className="eco-panel__list">
              {studioList.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <a href="#studio" className="eco-link">
              Build with our Studio →
            </a>
          </article>
          <div className="eco-bridge">
            <Coin large className="eco-mint" />
            <p>
              The Platform finds the partnership. <span>The Studio builds what comes out of it.</span>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------- 03 For athletes & creators ---------- */

const talentSteps = [
  ["Your own app", "A home for your audience that you own, on iOS, Android and the web."],
  ["Paid expertise", "Turn what you know into lessons and programmes people pay for."],
  ["Memberships and digital products", "Recurring income from the people who already follow you."],
  ["Brand partnerships", "Meet brands whose customers already look like your audience."],
  ["Collaborations with companies", "Co-create products and campaigns, not just sponsored posts."],
] as const;

const brandSteps = [
  ["Discover talent", "Athletes, creators and influencers in one place."],
  ["Find relevant talent", "Credible people whose audience already looks like your customer."],
  ["Launch campaigns", "Brief, agree and manage a campaign from first message to delivery."],
  ["Co-branded collections", "Make products together with the people your customers trust."],
  ["Long-term partnerships", "Relationships that last longer than one post."],
] as const;

function Steps({ items }: { items: readonly (readonly [string, string])[] }) {
  return (
    <ol className="eco-steps">
      {items.map(([title, body], i) => (
        <li key={title}>
          <span className="eco-steps__n">{String(i + 1).padStart(2, "0")}</span>
          <div>
            <h3>{title}</h3>
            <p>{body}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}

export function EcoTalent() {
  return (
    <section id="talent" className="eco-section eco-ruled" aria-labelledby="eco-talent-title">
      <div className="eco-wrap">
        <p className="eco-eyebrow">For athletes &amp; creators</p>
        <h2 id="eco-talent-title" className="eco-h2 eco-h2--audience">
          Your audience is an opportunity. <span className="eco-gold">Build something with it.</span>
        </h2>
        <div className="eco-split">
          <div className="eco-media eco-media--portrait" data-reveal>
            <Image
              src="/work/editorial/talent.webp"
              alt="An athlete in a black training top, braid over one shoulder, looking into the camera."
              fill
              sizes="(min-width: 1320px) 556px, (min-width: 760px) 45vw, 92vw"
            />
          </div>
          <div>
            <Steps items={talentSteps} />
            <div className="eco-cta-row">
              <a href={contactHref("talent")} data-contact="talent" className="eco-btn eco-btn--primary">
                Build your digital ecosystem
              </a>
              <a href="#case" className="eco-link eco-link--quiet">
                See an example ↓
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------- 04 For brands ---------- */

export function EcoBrands() {
  return (
    <section id="brands" className="eco-section eco-brands" aria-labelledby="eco-brands-title">
      <div className="eco-wrap">
        <p className="eco-eyebrow">For brands</p>
        <h2 id="eco-brands-title" className="eco-h2 eco-h2--audience">
          Find the people who move your brand forward.
        </h2>
        <div className="eco-split">
          <div>
            <Steps items={brandSteps} />
            <div className="eco-cta-row">
              <a href={contactHref("brands")} data-contact="brands" className="eco-btn eco-btn--ink">
                Find your next partnership
              </a>
              <a href="#platform" className="eco-link eco-link--ink">
                Preview the Platform ↓
              </a>
            </div>
          </div>
          <figure className="eco-figure">
            <div className="eco-media eco-media--portrait eco-media--stone" data-reveal>
              <Image
                src="/work/editorial/brands.webp"
                alt="Luka Modrić in Croatia’s blue checked Nike shirt with the captain’s armband, at the 2026 World Cup."
                fill
                sizes="(min-width: 1320px) 556px, (min-width: 760px) 45vw, 92vw"
              />
            </div>
            <figcaption className="eco-figure__credit">
              Luka Modrić in Croatia’s Nike kit, 2026 World Cup. Photo: Bryan Berlin,{" "}
              <a href="https://creativecommons.org/licenses/by-sa/4.0/" target="_blank" rel="noopener license">
                CC BY-SA 4.0
              </a>
              , cropped, via{" "}
              <a
                href="https://commons.wikimedia.org/wiki/File:Luka_Modric_Croatia_v_Portugal_2_July_2026-153.jpg"
                target="_blank"
                rel="noopener"
              >
                Wikimedia Commons
              </a>
              . Not affiliated with MintedScale.
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}

/* ---------- 06 Studio ---------- */

const build = [
  ["Custom mobile apps", "iOS and Android, designed and shipped to the stores."],
  ["Athlete and creator apps", "Lessons, community and commerce under your own name."],
  ["Membership and subscription platforms", "Accounts, payments and access, end to end."],
  ["AI-powered applications", "AI that does real work inside a product."],
  ["Web platforms and SaaS", "From a first version to a platform you can run a business on."],
  ["Digital ecosystems for brands", "Apps, sites and shops that work as one."],
] as const;

export function EcoStudio() {
  return (
    <section id="studio" className="eco-section eco-ruled eco-studio" aria-labelledby="eco-studio-title">
      <div className="eco-wrap">
        <p className="eco-eyebrow">MintedScale Studio</p>
        <div className="eco-head-row">
          <h2 id="eco-studio-title" className="eco-h2">
            Your vision. <span className="eco-gold">Our technology.</span>
          </h2>
          <div className="eco-head-row__side">
            <p className="eco-side-copy">
              A digital product studio. We design, build and run the product, from the first sketch to the
              version people pay for.
            </p>
            <a href="#case" className="eco-link">
              See an example ↓
            </a>
          </div>
        </div>

        <h3 className="eco-kicker">What we build</h3>
        <div className="eco-hair eco-build">
          {build.map(([title, body], i) => (
            <div key={title} className="eco-cell">
              <p className="eco-cell__n">{String(i + 1).padStart(2, "0")}</p>
              <h4>{title}</h4>
              <p>{body}</p>
            </div>
          ))}
        </div>

        <div className="eco-cta-row">
          <a
            href={contactHref("business")}
            data-contact="business"
            className="eco-btn eco-btn--secondary eco-btn--gold-hover"
          >
            Build your next digital product
          </a>
        </div>
      </div>
    </section>
  );
}

/* ---------- 07 Case study ---------- */

export function EcoCase() {
  return (
    <section id="case" className="eco-section eco-ruled eco-case" aria-labelledby="eco-case-title">
      <div className="eco-wrap">
        <p className="eco-eyebrow">Case study · Joker Akademija</p>
        <div className="eco-head-row">
          <h2 id="eco-case-title" className="eco-h2">
            Real people. Real products. Real partnerships.
          </h2>
          <p className="eco-head-row__side eco-side-copy">
            How it works, on one real example: an MMA fighter, the app we built for him, and his collection
            with a fashion brand.
          </p>
        </div>

        <ol className="eco-flow">
          <li className="eco-step">
            <div className="eco-step__pic">
              <div className="eco-media eco-media--portrait" data-reveal>
                <Image
                  src="/work/joker/athlete-gloves.webp"
                  alt="Aleksandar “Joker” Ilić in black and white, wearing MMA gloves. Photo from jokermma.com."
                  fill
                  sizes="(min-width: 860px) 30vw, 92vw"
                />
              </div>
            </div>
            <p className="eco-step__n">01 · The athlete</p>
            <h3>Aleksandar “Joker” Ilić</h3>
            <p>
              Professional MMA fighter: 18–8–0, with 13 wins by KO. He brings the skill, the audience and the
              name.
            </p>
            <p className="eco-step__part">
              <span>His part</span>
              The expertise: he teaches the academy.
            </p>
          </li>
          <li className="eco-step">
            <div className="eco-step__pic">
              <div className="eco-media eco-media--portrait eco-media--app" data-reveal>
                <Image
                  src="/work/joker/flow-app.webp"
                  alt="The Joker Akademija iOS app on a phone: the academy home with lessons to continue and programmes such as MMA Fundamentals."
                  fill
                  sizes="(min-width: 860px) 30vw, 92vw"
                />
              </div>
            </div>
            <p className="eco-step__n">02 · The app</p>
            <h3>Joker Akademija</h3>
            <p>
              Web app and iOS app on one account: video lessons in 8 categories, Joker Club membership, a signed
              certificate and a shop.
            </p>
            <p className="eco-step__part eco-step__part--ours">
              <span>MintedScale’s part</span>
              We built it: the web app, the iOS app and the shop inside.
            </p>
          </li>
          <li className="eco-step">
            <div className="eco-step__pic">
              <div className="eco-media eco-media--portrait eco-media--stone" data-reveal>
                <Image
                  src="/work/the-odds/flow-tees.webp"
                  alt="Two T-shirts from THE ODDS × JOKER: a black tee with a Joker portrait and an orange tee printed “Laugh”."
                  fill
                  sizes="(min-width: 860px) 30vw, 92vw"
                />
              </div>
            </div>
            <p className="eco-step__n">03 · The brand</p>
            <h3>THE ODDS × JOKER</h3>
            <p>A co-branded T-shirt collection with the fashion and lifestyle brand THE ODDS.</p>
            <p className="eco-step__part eco-step__part--ours">
              <span>MintedScale’s part</span>
              Connecting athletes with brands is what our Platform is for. This deal Joker made with THE ODDS
              himself; we did not broker it.
            </p>
          </li>
        </ol>

        <div className="eco-case__foot">
          <p className="eco-note">
            Fight record as published on jokermma.com. Both Joker sites say “Powered by MintedScale” in the
            footer. Tee photo: THE ODDS.
          </p>
          <div className="eco-links">
            <a href={links.jokerSite} target="_blank" rel="noopener" className="eco-link">
              jokermma.com ↗
            </a>
            <a href={links.jokerApp} target="_blank" rel="noopener" className="eco-link">
              app.jokermma.com ↗
            </a>
            <a href={links.oddsCollab} target="_blank" rel="noopener" className="eco-link">
              THE ODDS × JOKER ↗
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------- 08 Final CTA ---------- */

const finalPaths = [
  { key: "talent", label: "For athletes & creators", title: "Build your digital ecosystem." },
  { key: "brands", label: "For brands", title: "Find your next partnership." },
  { key: "business", label: "For businesses", title: "Build your next digital product." },
] as const;

export function EcoFinal() {
  return (
    <section id="contact" className="eco-final" aria-labelledby="eco-final-title">
      <div className="eco-wrap">
        <h2 id="eco-final-title">
          Let’s build something <span className="eco-serif">that matters.</span>
        </h2>
        <div className="eco-hair eco-paths">
          {finalPaths.map((p) => (
            <a key={p.key} href={contactHref(p.key)} data-contact={p.key} className="eco-path">
              <span className="eco-eyebrow" style={{ margin: 0 }}>
                {p.label}
              </span>
              <span className="eco-path__row">
                <span className="eco-path__title">{p.title}</span>
                <span aria-hidden="true" className="eco-path__arrow">
                  →
                </span>
              </span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- Footer ---------- */

export function EcoFooter() {
  return (
    <footer className="eco-footer">
      <div className="eco-wrap eco-footer__inner">
        <div className="eco-footer__brand">
          <Coin />
          <Wordmark />
        </div>
        <div className="eco-footer__links">
          <a href={`mailto:${site.email}`}>{site.email}</a>
          <a href={site.instagram} target="_blank" rel="noopener">
            Instagram @mintedscale
          </a>
          <a href={site.tiktok} target="_blank" rel="noopener">
            TikTok @mintedscale
          </a>
        </div>
        <div className="eco-footer__meta">
          <span>
            <b>EN</b> / BHS soon
          </span>
          <span>© 2026 MintedScale</span>
        </div>
      </div>
    </footer>
  );
}
