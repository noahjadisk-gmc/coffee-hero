"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useLocale } from "@/components/LocaleProvider";

const NAV = [
  { label: "Shop", href: "#shop" },
  { label: "Locations", href: "#locations" },
  { label: "About", href: "#about" },
  { label: "Equipment", href: "#shop" },
  { label: "Contact", href: "#contact" },
];

export function Header() {
  const { t } = useLocale();
  const hero = t.hero;
  const headerRef = useRef<HTMLElement>(null);
  const [pastHeader, setPastHeader] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const headerHeight = headerRef.current?.offsetHeight ?? 80;
      setPastHeader(window.scrollY > headerHeight);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  return (
    <>
      <header
        ref={headerRef}
        className="fixed inset-x-0 top-0 z-50 border-b border-border bg-bg transition-all duration-500"
      >
        <div className="mx-auto flex max-w-[1320px] items-center justify-between px-5 py-4 md:px-8 md:py-5 lg:px-10">
          <a
            href="#"
            className="font-serif text-2xl font-medium tracking-tight text-espresso md:text-[1.75rem] lg:text-3xl"
          >
            Coffee District
          </a>

          <nav className="hidden items-center gap-9 lg:flex">
            {NAV.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="type-meta text-text/75 transition-colors hover:text-espresso"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center lg:hidden">
            <button
              type="button"
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              onClick={() => setMenuOpen((v) => !v)}
              className="flex h-10 w-10 flex-col items-center justify-center gap-1.5"
            >
              <span
                className={`h-px w-5 bg-espresso transition-transform ${menuOpen ? "translate-y-[3.5px] rotate-45" : ""}`}
              />
              <span
                className={`h-px w-5 bg-espresso transition-opacity ${menuOpen ? "opacity-0" : ""}`}
              />
              <span
                className={`h-px w-5 bg-espresso transition-transform ${menuOpen ? "-translate-y-[3.5px] -rotate-45" : ""}`}
              />
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {pastHeader && !menuOpen && (
          <motion.div
            initial={{ y: "100%", opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: "100%", opacity: 0 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-x-0 bottom-0 z-50 border-t border-border bg-bg/95 px-5 pt-4 backdrop-blur-md pb-[max(1rem,env(safe-area-inset-bottom))] lg:hidden"
          >
            <a href="#locations" className="btn-solid w-full justify-center">
              {hero.ctaPrimary}
            </a>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-40 flex flex-col bg-bg lg:hidden"
          >
            <div className="flex flex-1 flex-col justify-center px-8 pt-20">
              {NAV.map((item, i) => (
                <motion.a
                  key={item.label}
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.05 + i * 0.06 }}
                  className="border-b border-border py-6 font-serif text-4xl italic text-espresso"
                >
                  {item.label}
                </motion.a>
              ))}
              <motion.a
                href="#locations"
                onClick={() => setMenuOpen(false)}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className="btn-solid mt-10 inline-flex"
              >
                {hero.ctaPrimary}
              </motion.a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
