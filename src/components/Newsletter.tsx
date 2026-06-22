"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { fadeUp } from "@/lib/reveal";
import { images } from "@/lib/images";

export function Newsletter() {
  return (
    <section id="contact" className="border-t border-border">
      <div className="grid md:grid-cols-2">
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="flex flex-col justify-center bg-espresso px-8 py-24 md:px-14 md:py-32"
        >
          <h2 className="type-section-lg italic text-surface">
            Stay caffeinated
          </h2>
          <p className="type-lead mt-6 max-w-md text-surface/65">
            Get new drops, guest roaster updates and coffee notes from Coffee
            District.
          </p>
          <form
            onSubmit={(e) => e.preventDefault()}
            className="mt-10 flex flex-col gap-3 sm:flex-row"
          >
            <input
              type="email"
              placeholder="Enter your email"
              className="type-body flex-1 border border-surface/20 bg-transparent px-5 py-4 text-surface outline-none focus:border-surface/50"
            />
            <button
              type="submit"
              className="btn-solid bg-surface text-espresso hover:opacity-90"
            >
              Subscribe
            </button>
          </form>
        </motion.div>

        <div className="relative min-h-[400px] overflow-hidden md:min-h-full">
          <Image
            src={images.newsletter}
            alt="Coffee District iced coffee close-up"
            fill
            className="img-warm object-cover object-[center_30%]"
            sizes="(max-width: 768px) 100vw, 50vw"
          />
        </div>
      </div>
    </section>
  );
}
