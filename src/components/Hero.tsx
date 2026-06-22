"use client";

import { motion } from "framer-motion";

const ease = [0.22, 1, 0.36, 1] as const;

const fadeUp = {
  hidden: { y: 14 },
  visible: { y: 0, transition: { duration: 0.75, ease } },
};

export function Hero() {
  return (
    <section className="grain hero-section bg-bg">
      <div className="hero-shell mx-auto px-5 text-center lg:px-12 xl:px-16">
        <div className="hero-stack">
          <motion.h1
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            transition={{ delay: 0.08 }}
            className="hero-headline font-serif font-medium text-espresso"
          >
            <span className="italic">Amsterdam&apos;s</span>
            <br />
            Specialty Coffee
            <br />
            <span className="italic text-pastry/90">District</span>
          </motion.h1>

          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            transition={{ delay: 0.18 }}
            className="hidden flex-wrap items-center justify-center gap-4 lg:flex"
          >
            <a href="#locations" className="btn-pill btn-pill-primary hero-pill">
              Order To Go →
            </a>
            <a href="#locations" className="btn-pill btn-pill-secondary hero-pill">
              View locations
            </a>
          </motion.div>

          <motion.p
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            transition={{ delay: 0.28 }}
            className="hero-subcopy mx-auto text-coffee/80"
          >
            From espresso-based classics to rotating filter coffees and carefully
            selected brewing gear, Coffee District brings specialty coffee into
            everyday Amsterdam.
          </motion.p>
        </div>
      </div>
    </section>
  );
}
