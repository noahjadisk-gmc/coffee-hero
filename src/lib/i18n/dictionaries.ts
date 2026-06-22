import type { Dictionary, Locale } from "./types";

export const dictionaries: Record<Locale, Dictionary> = {
  en: {
    hero: {
      line1: "Amsterdam's",
      line2: "Specialty Coffee",
      line3: "District",
      ctaPrimary: "Order To Go →",
      ctaSecondary: "View locations",
      subcopy:
        "From espresso-based classics to rotating filter coffees and carefully selected brewing gear, Coffee District brings specialty coffee into everyday Amsterdam.",
      langLabel: "Language",
    },
  },
  nl: {
    hero: {
      line1: "Amsterdam's",
      line2: "Specialty Koffie",
      line3: "District",
      ctaPrimary: "Bestel To Go →",
      ctaSecondary: "Bekijk vestigingen",
      subcopy:
        "Van espresso-klassiekers tot wisselende filterkoffies en zorgvuldig geselecteerde koffiegear brengt Coffee District specialty coffee naar het dagelijkse Amsterdam.",
      langLabel: "Taal",
    },
  },
};

export const DEFAULT_LOCALE: Locale = "nl";
