"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { fadeUp } from "@/lib/reveal";
import { images } from "@/lib/images";

export function StorySection() {
  return (
    <section id="about" className="section-pad border-t border-border bg-bg-light">
      <div className="mx-auto grid max-w-[1320px] items-center gap-14 px-5 md:grid-cols-2 md:gap-16 md:px-8 lg:gap-20 lg:px-10">
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          <h2 className="type-section mb-7 text-espresso">
            From a tiny bar
            <br />
            to an Amsterdam
            <br />
            <span className="italic">coffee ritual</span>
          </h2>
          <p className="type-lead max-w-md text-coffee/85">
            Coffee District started in 2017 as a hole-in-the-wall coffee bar
            inside a fashion store in Amsterdam Zuid. When the store closed in
            2019, we opened our own specialty café — and have since grown into
            multiple Amsterdam locations, sharing our love of coffee with the
            neighbourhood.
          </p>
        </motion.div>

        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          transition={{ delay: 0.12 }}
          className="relative"
        >
          <div className="border border-border">
            <Image
              src={images.story}
              alt="Coffee District café interior in Amsterdam"
              width={900}
              height={1100}
              className="img-warm aspect-[4/5] w-full object-cover"
            />
          </div>
          <p className="type-label mt-4 text-taupe">
            Amsterdam Zuid, since 2017
          </p>
        </motion.div>
      </div>
    </section>
  );
}
