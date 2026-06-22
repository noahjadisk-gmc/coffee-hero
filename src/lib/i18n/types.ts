export type Locale = "en" | "nl";

export type HeroCopy = {
  line1: string;
  line2: string;
  line3: string;
  ctaPrimary: string;
  ctaSecondary: string;
  subcopy: string;
  langLabel: string;
};

export type Dictionary = {
  hero: HeroCopy;
};
