import Image from "next/image";

type Brand = {
  name: string;
  src: string;
  width: number;
  height: number;
  invert?: boolean;
};

const BRANDS: Brand[] = [
  {
    name: "Five Ways",
    src: "/images/coffee-district/brands/five-ways.png",
    width: 140,
    height: 52,
  },
  {
    name: "Guest Roasters",
    src: "/images/coffee-district/brands/guest-roasters.svg",
    width: 160,
    height: 32,
  },
  {
    name: "Huskee",
    src: "/images/coffee-district/brands/huskee.png",
    width: 110,
    height: 40,
  },
  {
    name: "Kinto",
    src: "/images/coffee-district/brands/kinto.svg",
    width: 90,
    height: 28,
  },
  {
    name: "Moccamaster",
    src: "/images/coffee-district/brands/moccamaster.png",
    width: 150,
    height: 36,
    invert: true,
  },
  {
    name: "Fellow",
    src: "/images/coffee-district/brands/fellow.svg",
    width: 100,
    height: 28,
  },
  {
    name: "Timemore",
    src: "/images/coffee-district/brands/timemore.png",
    width: 120,
    height: 36,
  },
];

function BrandLogo({
  brand,
  className = "",
}: {
  brand: Brand;
  className?: string;
}) {
  return (
    <div
      className={`brand-marquee-item flex h-10 shrink-0 items-center justify-center px-8 ${className}`}
      title={brand.name}
    >
      <Image
        src={brand.src}
        alt={`${brand.name} logo`}
        width={brand.width}
        height={brand.height}
        className={`brand-logo h-8 w-auto max-w-[120px] object-contain ${
          brand.invert ? "brand-logo-invert" : ""
        }`}
      />
    </div>
  );
}

export function CategoryStrip() {
  const marqueeBrands = [...BRANDS, ...BRANDS];

  return (
    <section className="border-y border-border bg-surface">
      {/* Mobile — horizontal scroll */}
      <div className="overflow-x-auto scrollbar-hide lg:hidden">
        <div className="flex w-max items-center gap-12 px-6 py-6">
          {BRANDS.map((brand) => (
            <BrandLogo key={brand.name} brand={brand} className="px-0" />
          ))}
        </div>
      </div>

      {/* Desktop — infinite marquee */}
      <div className="brand-marquee hidden overflow-hidden py-8 lg:block">
        <div className="brand-marquee-track flex w-max items-center">
          {marqueeBrands.map((brand, i) => (
            <BrandLogo key={`${brand.name}-${i}`} brand={brand} />
          ))}
        </div>
      </div>
    </section>
  );
}
