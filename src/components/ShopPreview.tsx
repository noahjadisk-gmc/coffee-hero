"use client";

import Image from "next/image";
import { useCallback, useRef } from "react";
import { images } from "@/lib/images";

type Bestseller = {
  name: string;
  price: string;
  category: string;
  description: string;
  image: string;
  alt: string;
  href: string;
  soldOut?: boolean;
};

const BESTSELLERS: Bestseller[] = [
  {
    name: "Huskee — Cup To Go Large — Beige",
    price: "€20,00",
    category: "To go",
    description: "Reusable cup · Huskee composite · Large · Beige",
    image: images.products.huskeeLarge,
    alt: "Huskee reusable cup large beige",
    href: "https://coffeedistrict.nl/products/huskee-cup-to-go-large-beige",
  },
  {
    name: "Huskee — Cup To Go Medium — Beige",
    price: "€18,00",
    category: "To go",
    description: "Reusable cup · Huskee composite · Medium · Beige",
    image: images.products.huskeeMedium,
    alt: "Huskee reusable cup medium beige",
    href: "https://coffeedistrict.nl/products/huskee-cup-to-go-small-beige",
  },
  {
    name: "Kinto — To Go Cup Black — 240 ml",
    price: "€43,00",
    category: "To go",
    description: "Travel cup · Stainless steel · Black · 240 ml",
    image: images.products.kintoBlack,
    alt: "Kinto to-go cup black 240ml",
    href: "https://coffeedistrict.nl/products/kinto-to-go-cup-black-240-ml",
  },
  {
    name: "Moccamaster — Filter Coffee Machine — Silver",
    price: "€239,00",
    category: "Brewing equipment",
    description: "Automatic filter brewer · Silver · Home brewing essential",
    image: images.products.moccamasterSilver,
    alt: "Moccamaster automatic filter coffee machine silver",
    href: "https://coffeedistrict.nl/products/moccamaster-automatic-filter-coffee-machine-silver",
    soldOut: true,
  },
  {
    name: "Moccamaster Filters",
    price: "€4,50",
    category: "Brewing equipment",
    description: "Filter papers · 100 pcs · Moccamaster compatible",
    image: images.products.moccamasterFilters,
    alt: "Moccamaster filter papers",
    href: "https://coffeedistrict.nl/products/moccamaster-filters-100pcs",
  },
];

function ProductCard({ product }: { product: Bestseller }) {
  return (
    <article className="shop-product-card">
      <a
        href={product.href}
        target="_blank"
        rel="noopener noreferrer"
        className="shop-product-media group block"
      >
        <Image
          src={product.image}
          alt={product.alt}
          width={480}
          height={560}
          className="img-warm h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
          sizes="(max-width: 768px) 78vw, 33vw"
        />
        {product.soldOut && (
          <span className="shop-sold-out">Uitverkocht</span>
        )}
      </a>

      <div className="shop-product-body">
        <p className="shop-product-category">{product.category}</p>
        <a
          href={product.href}
          target="_blank"
          rel="noopener noreferrer"
          className="shop-product-title"
        >
          {product.name}
        </a>
        <p className="shop-product-price">{product.price}</p>
        <p className="shop-product-desc">{product.description}</p>
      </div>
    </article>
  );
}

export function ShopPreview() {
  const trackRef = useRef<HTMLDivElement>(null);

  const scroll = useCallback((direction: "prev" | "next") => {
    const track = trackRef.current;
    if (!track) return;

    const card = track.querySelector<HTMLElement>(".shop-product-card");
    const gap = 24;
    const amount = card ? card.offsetWidth + gap : track.clientWidth * 0.85;

    track.scrollBy({
      left: direction === "next" ? amount : -amount,
      behavior: "smooth",
    });
  }, []);

  return (
    <section id="shop" className="shop-bestsellers section-pad bg-surface">
      <div className="mx-auto max-w-[1320px] px-5 md:px-8 lg:px-10">
        <h2 className="shop-bestsellers-title">Bestsellers</h2>

        <div className="shop-carousel-wrap">
          <button
            type="button"
            onClick={() => scroll("prev")}
            className="shop-carousel-arrow shop-carousel-arrow-left"
            aria-label="Previous products"
          >
            ‹
          </button>

          <div ref={trackRef} className="shop-carousel scrollbar-hide">
            {BESTSELLERS.map((product) => (
              <ProductCard key={product.name} product={product} />
            ))}
          </div>

          <button
            type="button"
            onClick={() => scroll("next")}
            className="shop-carousel-arrow shop-carousel-arrow-right"
            aria-label="Next products"
          >
            ›
          </button>
        </div>

        <div className="mt-12 text-center md:mt-14">
          <a
            href="https://coffeedistrict.nl/collections/all"
            target="_blank"
            rel="noopener noreferrer"
            className="shop-cta-btn"
          >
            Shop nu
          </a>
        </div>
      </div>
    </section>
  );
}
