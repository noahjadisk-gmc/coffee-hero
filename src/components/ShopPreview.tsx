"use client";

import Image from "next/image";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { fadeUp } from "@/lib/reveal";
import { images } from "@/lib/images";

const TABS = ["To go", "Brewing equipment", "Homeware", "Coffee", "Books"] as const;
type Tab = (typeof TABS)[number];

type Product = {
  name: string;
  price: string;
  tag: string;
  tab: Tab;
  image: string;
  alt: string;
  href: string;
};

const PRODUCTS: Product[] = [
  {
    name: "HUSKEE — CUP TO GO LARGE — BEIGE",
    price: "€20,00",
    tag: "Reusable to-go cup",
    tab: "To go",
    image: images.products.huskeeLarge,
    alt: "Huskee reusable cup large beige from Coffee District",
    href: "https://coffeedistrict.nl/products/huskee-cup-to-go-large-beige",
  },
  {
    name: "HUSKEE — CUP TO GO MEDIUM — BEIGE",
    price: "€18,00",
    tag: "Daily coffee essential",
    tab: "To go",
    image: images.products.huskeeMedium,
    alt: "Huskee reusable cup medium beige from Coffee District",
    href: "https://coffeedistrict.nl/products/huskee-cup-to-go-small-beige",
  },
  {
    name: "KINTO — TO GO CUP BLACK — 240 ML",
    price: "€43,00",
    tag: "Minimal travel cup",
    tab: "To go",
    image: images.products.kintoBlack,
    alt: "Kinto to-go cup black 240ml from Coffee District",
    href: "https://coffeedistrict.nl/products/kinto-to-go-cup-black-240-ml",
  },
  {
    name: "MOCCAMASTER — AUTOMATIC FILTER COFFEE MACHINE — SILVER",
    price: "€239,00",
    tag: "Home brewing",
    tab: "Brewing equipment",
    image: images.products.moccamasterSilver,
    alt: "Moccamaster automatic filter coffee machine silver",
    href: "https://coffeedistrict.nl/products/moccamaster-automatic-filter-coffee-machine-silver",
  },
  {
    name: "MOCCAMASTER FILTERS",
    price: "€4,50",
    tag: "Filter coffee essential",
    tab: "Brewing equipment",
    image: images.products.moccamasterFilters,
    alt: "Moccamaster filter papers from Coffee District",
    href: "https://coffeedistrict.nl/products/moccamaster-filters-100pcs",
  },
];

function ProductCard({ product }: { product: Product }) {
  return (
    <article className="group w-[280px] shrink-0 border border-border bg-surface transition-colors hover:border-coffee/30 md:w-full">
      <div className="relative aspect-[3/4] overflow-hidden border-b border-border transition-transform duration-300 group-hover:-translate-y-1">
        <Image
          src={product.image}
          alt={product.alt}
          fill
          className="img-warm object-cover"
          sizes="(max-width: 768px) 280px, 25vw"
        />
      </div>
      <div className="px-6 py-6">
        <p className="type-label mb-2.5 text-taupe">
          {product.tag}
        </p>
        <h3 className="type-meta mb-4 font-medium leading-snug tracking-wide text-espresso">
          {product.name}
        </h3>
        <div className="flex items-center justify-between border-t border-border pt-5">
          <span className="type-body text-coffee">{product.price}</span>
          <a
            href={product.href}
            target="_blank"
            rel="noopener noreferrer"
            className="link-cta type-link text-espresso"
          >
            View product →
          </a>
        </div>
      </div>
    </article>
  );
}

export function ShopPreview() {
  const [activeTab, setActiveTab] = useState<Tab>("To go");

  const filtered = PRODUCTS.filter((p) => p.tab === activeTab);

  return (
    <section id="shop" className="section-pad border-t border-border bg-bg-light">
      <div className="mx-auto max-w-[1320px] px-5 md:px-8 lg:px-10">
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="mb-12 flex flex-col gap-5 md:mb-14 md:flex-row md:items-end md:justify-between"
        >
          <div>
            <h2 className="type-section text-espresso">
              Selected for better brewing
            </h2>
            <p className="type-lead mt-3 max-w-lg text-coffee/80">
              From reusable cups to brewing equipment and home coffee essentials.
            </p>
          </div>
          <a
            href="https://coffeedistrict.nl/collections/all"
            target="_blank"
            rel="noopener noreferrer"
            className="link-cta type-link text-espresso"
          >
            Full shop →
          </a>
        </motion.div>

        <div className="mb-12 flex gap-0 overflow-x-auto border-b border-border scrollbar-hide">
          {TABS.map((tab) => (
            <button
              key={tab}
              type="button"
              onClick={() => setActiveTab(tab)}
              className={`type-label shrink-0 border-b-2 px-5 py-3.5 transition-colors md:px-6 ${
                activeTab === tab
                  ? "border-espresso text-espresso"
                  : "border-transparent text-taupe hover:text-coffee"
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        {filtered.length > 0 ? (
          <>
            <div className="hidden gap-px border border-border bg-border md:grid md:grid-cols-4">
              <AnimatePresence mode="popLayout">
                {filtered.map((product) => (
                  <motion.div
                    key={product.name}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.35 }}
                  >
                    <ProductCard product={product} />
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>

            <div className="flex gap-4 overflow-x-auto pb-2 scrollbar-hide md:hidden">
              {filtered.map((product) => (
                <ProductCard key={product.name} product={product} />
              ))}
            </div>
          </>
        ) : (
          <p className="type-body border border-border bg-surface px-8 py-14 text-center text-coffee/80">
            Browse coffee beans, homeware and books in the{" "}
            <a
              href="https://coffeedistrict.nl/collections/all"
              target="_blank"
              rel="noopener noreferrer"
              className="text-espresso underline underline-offset-4"
            >
              Coffee District webshop
            </a>
            .
          </p>
        )}
      </div>
    </section>
  );
}
