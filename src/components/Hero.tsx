"use client";

import { useLocale } from "@/components/LocaleProvider";

export function Hero() {
  const { t } = useLocale();
  const hero = t.hero;

  return (
    <section className="grain hero-section bg-bg">
      <div className="hero-shell mx-auto px-5 text-center lg:px-12 xl:px-16">
        <div className="hero-stack">
          <h1 className="hero-headline hero-reveal font-serif font-medium text-espresso">
            <span className="italic">{hero.line1}</span>
            <br />
            {hero.line2}
            <br />
            <span className="italic text-pastry/90">{hero.line3}</span>
          </h1>

          <div className="hero-reveal hero-reveal--delay-1 flex flex-wrap items-center justify-center gap-4">
            <a href="#locations" className="btn-pill btn-pill-primary hero-pill">
              {hero.ctaPrimary}
            </a>
            <a href="#locations" className="btn-pill btn-pill-secondary hero-pill">
              {hero.ctaSecondary}
            </a>
          </div>

          <p className="hero-reveal hero-reveal--delay-2 hero-subcopy mx-auto text-coffee/80">
            {hero.subcopy}
          </p>
        </div>
      </div>
    </section>
  );
}
