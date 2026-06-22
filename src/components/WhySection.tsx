"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { LOCATIONS } from "@/lib/locations";
import { fadeUp } from "@/lib/reveal";

export function WhySection() {
  return (
    <section className="section-pad bg-bg-light">
      <div className="mx-auto max-w-[1320px] px-5 md:px-8 lg:px-10">
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="mb-10 text-center md:mb-12"
        >
          <h2 className="type-section-lg italic text-espresso">
            Why Amsterdam comes back
          </h2>
          <p className="type-body mx-auto mt-4 max-w-md text-coffee/80">
            Three corners of the city. Same coffee standard.
          </p>
        </motion.div>

        <div className="location-showcase-track scrollbar-hide -mx-5 flex gap-4 overflow-x-auto px-5 pb-2 md:mx-0 md:grid md:grid-cols-3 md:gap-5 md:overflow-visible md:px-0 md:pb-0">
          {LOCATIONS.map((loc, i) => (
            <motion.article
              key={loc.address}
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-40px" }}
              transition={{ delay: i * 0.08 }}
              className="location-showcase-card shrink-0"
            >
              <Link href="#locations" className="location-showcase-link group">
                <div className="location-showcase-media">
                  <Image
                    src={loc.image}
                    alt={loc.alt}
                    fill
                    className="img-warm object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                    sizes="(max-width: 768px) 78vw, 33vw"
                  />
                  <div className="location-showcase-overlay" aria-hidden />
                  <div className="location-showcase-copy">
                    <p className="location-showcase-area">{loc.area}</p>
                    <h3 className="location-showcase-title">{loc.address}</h3>
                    <p className="location-showcase-teaser">{loc.teaser}</p>
                  </div>
                </div>
              </Link>
            </motion.article>
          ))}
        </div>

        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="mt-10 text-center md:mt-12"
        >
          <Link href="#locations" className="link-cta type-link text-espresso">
            All locations & hours →
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
