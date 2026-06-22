const NAV = [
  { label: "Shop", href: "#shop" },
  { label: "Locations", href: "#locations" },
  { label: "About", href: "#about" },
  { label: "Equipment", href: "#shop" },
  { label: "Contact", href: "#contact" },
];
const SOCIAL = ["Instagram", "Facebook"];
const LEGAL = [
  "Privacybeleid",
  "Verzending en levering",
  "Algemene voorwaarden",
  "Herroepingsrecht",
];

export function Footer() {
  return (
    <footer className="border-t border-border bg-bg">
      <div className="mx-auto max-w-[1320px] px-5 py-16 md:px-8 lg:px-10">
        <div className="grid gap-12 md:grid-cols-4 md:gap-8">
          <div className="md:col-span-1">
            <p className="font-serif text-3xl text-espresso">Coffee District</p>
            <p className="type-meta mt-5 text-taupe">
              Demo redesign concept for Coffee District.
            </p>
          </div>

          <div>
            <p className="type-label mb-5 text-taupe">
              Navigate
            </p>
            <ul className="space-y-2.5">
              {NAV.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="type-meta text-coffee/85 transition-colors hover:text-espresso"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="type-label mb-5 text-taupe">
              Social
            </p>
            <ul className="space-y-2.5">
              {SOCIAL.map((link) => (
                <li key={link}>
                  <a
                    href="#"
                    className="type-meta text-coffee/85 transition-colors hover:text-espresso"
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="type-label mb-5 text-taupe">
              Legal
            </p>
            <ul className="space-y-2.5">
              {LEGAL.map((link) => (
                <li key={link}>
                  <a
                    href="#"
                    className="type-meta text-coffee/85 transition-colors hover:text-espresso"
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-14 border-t border-border pt-7">
          <p className="type-meta text-taupe">
            © {new Date().getFullYear()} Coffee District. Amsterdam specialty
            coffee since 2017.
          </p>
        </div>
      </div>
    </footer>
  );
}
