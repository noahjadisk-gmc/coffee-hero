export function Hero() {
  return (
    <section className="grain hero-section bg-bg">
      <div className="hero-shell mx-auto px-5 text-center lg:px-12 xl:px-16">
        <div className="hero-stack">
          <h1 className="hero-headline hero-reveal font-serif font-medium text-espresso">
            <span className="italic">Amsterdam&apos;s</span>
            <br />
            Specialty Coffee
            <br />
            <span className="italic text-pastry/90">District</span>
          </h1>

          <div className="hero-reveal hero-reveal--delay-1 flex flex-wrap items-center justify-center gap-4">
            <a href="#locations" className="btn-pill btn-pill-primary hero-pill">
              Order To Go →
            </a>
            <a href="#locations" className="btn-pill btn-pill-secondary hero-pill">
              View locations
            </a>
          </div>

          <p className="hero-reveal hero-reveal--delay-2 hero-subcopy mx-auto text-coffee/80">
            From espresso-based classics to rotating filter coffees and carefully
            selected brewing gear, Coffee District brings specialty coffee into
            everyday Amsterdam.
          </p>
        </div>
      </div>
    </section>
  );
}
