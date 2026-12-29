import type { Locale } from "./i18n";

/**
 * Dates as the visitor's browser shows them. Bosnian names are written out here
 * because Chrome ships without Bosnian date names and prints "M12" for December.
 */
const BS_DAYS = ["nedjelja", "ponedjeljak", "utorak", "srijeda", "četvrtak", "petak", "subota"];
const BS_MONTHS = [
  "januar",
  "februar",
  "mart",
  "april",
  "maj",
  "juni",
  "juli",
  "august",
  "septembar",
  "oktobar",
  "novembar",
  "decembar",
];

export function shortDay(d: Date, locale: Locale): string {
  return locale === "bs"
    ? BS_DAYS[d.getDay()].slice(0, 3)
    : d.toLocaleDateString("en-GB", { weekday: "short" });
}

export function shortMonth(d: Date, locale: Locale): string {
  return locale === "bs"
    ? BS_MONTHS[d.getMonth()].slice(0, 3)
    : d.toLocaleDateString("en-GB", { month: "short" });
}

export function clock(d: Date): string {
  return d.toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit" });
}

export function fullDate(d: Date, locale: Locale): string {
  const day =
    locale === "bs"
      ? `${BS_DAYS[d.getDay()]}, ${d.getDate()}. ${BS_MONTHS[d.getMonth()]}`
      : d.toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long" });
  return `${day}, ${clock(d)}`;
}
