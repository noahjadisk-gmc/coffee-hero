"use client";

import { useEffect, useState, type ReactNode } from "react";

function prefersReducedMotion() {
  try {
    return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  } catch {
    return false;
  }
}

export function OpeningReveal({ children }: { children: ReactNode }) {
  const [showIntro, setShowIntro] = useState(false);

  useEffect(() => {
    document.body.classList.remove("intro-played", "intro-skipped", "intro-active");

    if (prefersReducedMotion()) {
      document.body.classList.add("intro-skipped");
      return;
    }

    setShowIntro(true);
    document.body.classList.add("intro-active");

    const timer = window.setTimeout(() => {
      setShowIntro(false);
      document.body.classList.remove("intro-active");
      document.body.classList.add("intro-played");
    }, 1500);

    return () => {
      window.clearTimeout(timer);
      document.body.classList.remove("intro-active");
    };
  }, []);

  return (
    <>
      {showIntro && (
        <div className="opening-reveal" aria-hidden={false}>
          <div className="opening-reveal__inner">
            <p className="opening-reveal__mark font-serif">Coffee District</p>
            <p className="opening-reveal__eyebrow">Amsterdam Zuid · Since 2017</p>
            <div className="opening-reveal__track">
              <div className="opening-reveal__fill" />
            </div>
          </div>
        </div>
      )}
      {children}
    </>
  );
}
