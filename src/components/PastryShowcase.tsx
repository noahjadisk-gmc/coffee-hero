"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { images } from "@/lib/images";

const CARDS = [
  {
    num: "01",
    title: "Morning pastries",
    text: "The kind of counter you stop for before the day starts.",
    image: images.pastryShowcase.croissant,
    tilt: -2.5,
  },
  {
    num: "02",
    title: "Fresh sweets",
    text: "Selected to sit naturally next to espresso, filter or a quick takeaway.",
    image: images.pastryShowcase.sweet,
    tilt: 2,
  },
  {
    num: "03",
    title: "Coffee pairing",
    text: "Soft, buttery and sweet notes that make the coffee taste even better.",
    image: images.pastryShowcase.coffeePairing,
    tilt: -1.5,
  },
  {
    num: "04",
    title: "Amsterdam bakeries",
    text: "Sourced from local favourites and served fresh across the cafés.",
    image: images.pastryShowcase.counterDetail,
    tilt: 1.5,
  },
] as const;

const pop = { type: "spring" as const, stiffness: 340, damping: 22 };

const cardReveal = {
  hidden: (i: number) => ({
    opacity: 0,
    y: 24,
    scale: 0.9,
    rotate: CARDS[i].tilt,
  }),
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    scale: 1,
    rotate: 0,
    transition: { ...pop, delay: 0.08 + i * 0.07 },
  }),
};

export function PastryShowcase() {
  return (
    <section
      id="pastries"
      className="section-pad border-t border-border bg-bg-light"
    >
      <div className="mx-auto max-w-[1320px] px-5 md:px-8 lg:px-10">
        <div className="mb-12 flex flex-col gap-7 md:mb-14 lg:mb-16 lg:flex-row lg:items-end lg:justify-between">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          >
            <h2 className="type-section-lg max-w-lg text-espresso">
              Pastries worth
              <br />
              <span className="italic">the stop</span>
            </h2>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.65, delay: 0.06, ease: [0.22, 1, 0.36, 1] }}
            className="max-w-md lg:pb-1 lg:text-right"
          >
            <p className="type-lead text-coffee/85">
              Coffee District pairs its coffees with selected sweets and pastries
              from some of Amsterdam&apos;s best bakeries. Fresh, seasonal and
              made to turn a quick coffee run into a small ritual.
            </p>
            <a
              href="#locations"
              className="link-cta type-link mt-5 inline-block text-espresso"
            >
              View locations →
            </a>
          </motion.div>
        </div>

        <div className="grid gap-3 sm:gap-4 lg:grid-cols-12 lg:grid-rows-2 lg:gap-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.88, rotate: -4 }}
            whileInView={{ opacity: 1, scale: 1, rotate: -1.5 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ ...pop, delay: 0.05 }}
            whileHover={{ rotate: 0, scale: 1.02, transition: pop }}
            className="overflow-hidden border border-border bg-surface sm:max-w-xs lg:col-span-4 lg:row-span-2 lg:max-w-none"
          >
            <Image
              src={images.pastryShowcase.main}
              alt="Coffee District pastry display counter with croissants and cinnamon buns"
              width={600}
              height={750}
              className="img-warm aspect-[4/5] w-full object-cover object-center"
              sizes="(max-width: 1024px) 320px, 400px"
            />
            <div className="flex items-center justify-between border-t border-border px-5 py-4">
              <p className="font-serif text-base italic text-espresso">
                The counter
              </p>
              <p className="type-label text-taupe">
                Always fresh
              </p>
            </div>
          </motion.div>

          {CARDS.map((card, i) => (
            <motion.article
              key={card.title}
              custom={i}
              variants={cardReveal}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-30px" }}
              whileHover={{
                y: -5,
                rotate: card.tilt * 0.6,
                transition: { type: "spring", stiffness: 420, damping: 16 },
              }}
              className={`group flex flex-col border border-border bg-surface transition-colors hover:border-espresso/30 lg:col-span-4 ${
                i < 2 ? "lg:row-start-1" : "lg:row-start-2"
              }`}
            >
              <div className="relative overflow-hidden border-b border-border">
                <Image
                  src={card.image}
                  alt={card.title}
                  width={320}
                  height={200}
                  className="img-warm aspect-[16/10] w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                />
                <span className="absolute top-3 left-3 bg-surface/90 px-2.5 py-1 font-serif text-xs italic text-espresso">
                  {card.num}
                </span>
              </div>
              <div className="flex flex-1 flex-col justify-center px-5 py-4">
                <h3 className="type-card-title mb-1.5 text-espresso">
                  {card.title}
                </h3>
                <p className="type-meta text-coffee/80">
                  {card.text}
                </p>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
