import { otherLocale, type Dictionary, type Locale } from "@/lib/i18n";
import { site } from "@/lib/config";
import { LogoMark } from "./icons";
import { ThemeToggle } from "./theme-toggle";

const LABELS: Record<Locale, string> = { en: "EN", bs: "BHS" };

export function SiteNav({ t }: { t: Dictionary }) {
  const other = otherLocale(t.locale as Locale);

  return (
    <header className="nav" id="top">
      <a className="logo" href={`/${t.locale}`}>
        <LogoMark />
        {site.name}
      </a>
      <div className="navr">
        {/* A real link, so each language is a URL that can be shared and indexed. */}
        <a className="lang" href={`/${other}`} hrefLang={other} lang={other} aria-label={t.nav.otherLanguage}>
          {LABELS[other]}
        </a>
        <ThemeToggle label={t.nav.theme} />
        <a className="btn" href="#apply">
          <span className="long">{t.nav.cta}</span>
          <span className="short">{t.nav.ctaShort}</span>
        </a>
      </div>
    </header>
  );
}
