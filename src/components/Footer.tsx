"use client";

import { useState, type ReactNode } from "react";
import { LangSwitcher } from "@/components/LangSwitcher";
import { LOCATIONS } from "@/lib/locations";

const MENU = [
  { label: "Shop", href: "#shop" },
  { label: "Locations", href: "#locations" },
  { label: "About", href: "#about" },
  { label: "Pastries", href: "#pastries" },
  { label: "Contact", href: "#contact" },
  { label: "Privacybeleid", href: "#" },
  { label: "Algemene voorwaarden", href: "#" },
  { label: "Verzending en levering", href: "#" },
];

function SocialIcon({
  href,
  label,
  children,
}: {
  href: string;
  label: string;
  children: ReactNode;
}) {
  return (
    <a
      href={href}
      aria-label={label}
      className="footer-social-icon text-espresso transition-opacity hover:opacity-60"
    >
      {children}
    </a>
  );
}

function LocationAccordion() {
  const [open, setOpen] = useState<string | null>(LOCATIONS[0]?.address ?? null);

  return (
    <ul className="footer-accordion">
      {LOCATIONS.map((loc) => {
        const isOpen = open === loc.address;

        return (
          <li key={loc.address} className="border-b border-border">
            <button
              type="button"
              onClick={() => setOpen(isOpen ? null : loc.address)}
              className="footer-accordion-trigger"
              aria-expanded={isOpen}
            >
              <span
                className={`footer-chevron ${isOpen ? "footer-chevron-open" : ""}`}
                aria-hidden
              >
                ›
              </span>
              <span>Coffee District {loc.address}</span>
            </button>
            {isOpen && (
              <div className="footer-accordion-panel">
                <p>{loc.address}, Amsterdam</p>
                {loc.notes.map((note) => (
                  <p key={note}>{note}</p>
                ))}
                <a
                  href={loc.maps}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="footer-inline-link"
                >
                  Route →
                </a>
              </div>
            )}
          </li>
        );
      })}
    </ul>
  );
}

export function Footer() {
  return (
    <footer className="footer border-t border-border bg-bg-light">
      <div className="mx-auto max-w-[1320px] px-5 py-16 md:px-8 lg:py-20 lg:px-10">
        <div className="footer-grid">
          {/* Brand + contact */}
          <div className="footer-brand-col">
            <p className="footer-mark font-serif text-espresso">CD</p>

            <div className="footer-contact-block">
              <p className="footer-label">Contact informatie</p>
              <a
                href="mailto:info@coffeedistrict.nl"
                className="footer-contact-email"
              >
                info@coffeedistrict.nl
              </a>
              <div className="footer-social-row">
                <SocialIcon href="#" label="Facebook">
                  <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor">
                    <path d="M14 9h3V6h-3c-2.2 0-4 1.8-4 4v2H7v3h3v7h3v-7h2.5l.5-3H13v-2c0-.6.4-1 1-1z" />
                  </svg>
                </SocialIcon>
                <SocialIcon href="#" label="Instagram">
                  <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <rect x="3" y="3" width="18" height="18" rx="5" />
                    <circle cx="12" cy="12" r="4" />
                    <circle cx="17.5" cy="6.5" r="0.75" fill="currentColor" stroke="none" />
                  </svg>
                </SocialIcon>
                <SocialIcon href="mailto:info@coffeedistrict.nl" label="Email">
                  <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <rect x="3" y="5" width="18" height="14" rx="1" />
                    <path d="M3 7l9 6 9-6" />
                  </svg>
                </SocialIcon>
              </div>

              <LangSwitcher />
            </div>
          </div>

          {/* Locations */}
          <div>
            <p className="footer-label mb-5">Vestigingen</p>
            <LocationAccordion />
          </div>

          {/* Hours + company */}
          <div>
            <p className="footer-label mb-5">Openingstijden</p>
            <div className="footer-hours space-y-1">
              <p>
                <span className="text-coffee">Ma – Vr</span>{" "}
                <span className="text-text">07:30 – 16:30</span>
              </p>
              <p>
                <span className="text-coffee">Za – Zo</span>{" "}
                <span className="text-text">08:00 – 17:00</span>
              </p>
            </div>

            <div className="footer-company mt-10 space-y-1 text-coffee">
              <p className="text-text">Coffee District Amsterdam</p>
              <p>Willemsparkweg 8</p>
              <p>1071 HK Amsterdam</p>
              <p className="pt-3">Demo redesign concept</p>
              <p>KvK — placeholder</p>
              <p>BTW — placeholder</p>
            </div>
          </div>

          {/* Menu */}
          <div className="footer-menu-col">
            <p className="footer-label mb-5">Menu</p>
            <ul className="footer-menu space-y-2">
              {MENU.map((item) => (
                <li key={item.label}>
                  <a href={item.href} className="footer-menu-link">
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <p className="footer-copyright mt-14 text-coffee">
          © {new Date().getFullYear()} Coffee District. Amsterdam specialty coffee
          since 2017.
        </p>
      </div>
    </footer>
  );
}
