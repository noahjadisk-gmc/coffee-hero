"use client";

import { motion } from "framer-motion";
import { fadeUp } from "@/lib/reveal";

const CARDS = [
  {
    title: "Specialty coffee, daily",
    text: "Espresso-based favourites, filter coffees and rotating guest roasters from across Europe.",
    icon: (
      <svg viewBox="0 0 32 32" className="h-8 w-8" fill="none" stroke="currentColor" strokeWidth="1">
        <path d="M8 12h16v12a3 3 0 0 1-3 3H11a3 3 0 0 1-3-3V12z" />
        <path d="M24 14h2a2 2 0 0 1 0 4h-2M10 8v2M14 8v2M18 8v2" />
      </svg>
    ),
  },
  {
    title: "Pastries worth the stop",
    text: "Coffee paired with selected sweets from some of the best bakeries in Amsterdam.",
    icon: (
      <svg viewBox="0 0 32 32" className="h-8 w-8" fill="none" stroke="currentColor" strokeWidth="1">
        <path d="M6 20c0-6 5-10 10-10s10 4 10 10" />
        <path d="M8 20h16M10 24h12" />
      </svg>
    ),
  },
  {
    title: "Better coffee at home",
    text: "Beans, reusable to-go cups and brewing equipment selected for people who care about their brew.",
    icon: (
      <svg viewBox="0 0 32 32" className="h-8 w-8" fill="none" stroke="currentColor" strokeWidth="1">
        <rect x="6" y="10" width="20" height="16" rx="1" />
        <path d="M12 10V8a4 4 0 0 1 8 0v2" />
        <path d="M6 16h20" />
      </svg>
    ),
  },
];

export function WhySection() {
  return (
    <section className="section-pad bg-bg">
      <div className="mx-auto max-w-[1320px] px-5 md:px-8 lg:px-10">
        <motion.h2
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="type-section-lg mb-14 text-center italic text-espresso md:mb-16"
        >
          Why Amsterdam comes back
        </motion.h2>

        <div className="grid gap-px border border-border bg-border md:grid-cols-3">
          {CARDS.map((card, i) => (
            <motion.article
              key={card.title}
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-40px" }}
              transition={{ delay: i * 0.1 }}
              className="group bg-surface px-8 py-11 transition-colors hover:bg-bg-light md:px-10 md:py-14"
            >
              <div className="mb-7 text-coffee/60">{card.icon}</div>
              <h3 className="type-card-title mb-4 text-espresso">
                {card.title}
              </h3>
              <p className="type-body text-coffee/80">
                {card.text}
              </p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
