"use client";

import dynamic from "next/dynamic";
import Image from "next/image";
import { Reveal } from "@/lib/reveal";
import { LOCATIONS } from "@/lib/locations";

const LocationMap = dynamic(
  () => import("@/components/LocationMap").then((m) => m.LocationMap),
  {
    ssr: false,
    loading: () => (
      <div className="mt-12 flex h-[360px] items-center justify-center border border-border bg-surface md:mt-14 md:h-[440px]">
        <span className="type-meta text-taupe">Loading map…</span>
      </div>
    ),
  },
);

export function Locations() {
  return (
    <section id="locations" className="section-pad border-t border-border bg-bg">
      <div className="mx-auto max-w-[1320px] px-5 md:px-8 lg:px-10">
        <Reveal>
          <h2 className="type-section mb-14 max-w-xl text-espresso md:mb-16">
            Three Amsterdam stops.
            <br />
            <span className="italic">One coffee standard.</span>
          </h2>
        </Reveal>

        <div className="grid gap-6 md:grid-cols-3 md:gap-px md:border md:border-border md:bg-border">
          {LOCATIONS.map((loc, i) => (
            <article
              key={loc.address}
              className="flex flex-col border border-border bg-surface md:border-0"
            >
              <div className="relative aspect-[5/4] overflow-hidden md:aspect-[4/3]">
                <Image
                  src={loc.image}
                  alt={loc.alt}
                  fill
                  className="img-warm object-cover"
                  sizes="(max-width: 768px) 100vw, 33vw"
                  priority={i === 0}
                />
              </div>

              <div className="flex flex-1 flex-col px-7 py-8 md:px-8 md:py-9">
                <h3 className="type-card-title mb-4 text-espresso">
                  {loc.address}
                </h3>

                {loc.notes.length > 0 && (
                  <ul className="mb-5 space-y-1.5">
                    {loc.notes.map((note) => (
                      <li
                        key={note}
                        className="type-meta text-taupe"
                      >
                        {note}
                      </li>
                    ))}
                  </ul>
                )}

                <div className="type-meta mt-auto space-y-1.5 border-t border-border pt-5 text-coffee/85">
                  <p>
                    <span className="text-taupe">Weekdays</span>{" "}
                    {loc.hours.weekdays}
                  </p>
                  <p>
                    <span className="text-taupe">Weekend</span>{" "}
                    {loc.hours.weekend}
                  </p>
                </div>

                <a
                  href={loc.maps}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="link-cta type-link mt-6 inline-block text-espresso"
                >
                  View route →
                </a>
              </div>
            </article>
          ))}
        </div>

        <LocationMap />
      </div>
    </section>
  );
}
