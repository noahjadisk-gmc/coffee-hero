"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { fadeUp } from "@/lib/reveal";
import { images } from "@/lib/images";

const BULLETS = [
  "Espresso-based drinks",
  "Rotating filter coffees",
  "Guest roasters",
  "Fresh pastries",
  "Takeaway & seating, depending on location",
];

export function ExperienceSection() {
  return (
    <section className="section-pad border-t border-border bg-bg">
      <div className="mx-auto grid max-w-[1320px] items-center gap-14 px-5 md:grid-cols-2 md:gap-16 md:px-8 lg:gap-20 lg:px-10">
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="relative md:order-1"
        >
          <div className="border border-border md:-rotate-1">
            <Image
              src={images.experience}
              alt="Coffee District barista preparing specialty coffee"
              width={900}
              height={1100}
              className="img-warm aspect-[4/5] w-full object-cover"
            />
          </div>
        </motion.div>

        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="md:order-2"
        >
          <h2 className="type-section mb-7 text-espresso">
            Five Ways, guest roasters
            <br />
            <span className="italic">and pastries from the city</span>
          </h2>
          <p className="type-lead mb-9 max-w-md text-coffee/85">
            We serve coffee from Amsterdam-based Five Ways Coffee Roasters,
            alongside a changing selection of espresso and filter coffees from
            guest roasters around Europe — paired with pastries from some of the
            best bakeries in town.
          </p>
          <ul className="space-y-3 border-t border-border pt-7">
            {BULLETS.map((item) => (
              <li
                key={item}
                className="type-body flex items-start gap-3 text-coffee/85"
              >
                <span className="mt-2.5 h-px w-5 shrink-0 bg-coffee/40" />
                {item}
              </li>
            ))}
          </ul>
        </motion.div>
      </div>
    </section>
  );
}
