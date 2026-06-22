"use client";

import { useLocale } from "@/components/LocaleProvider";
import type { Locale } from "@/lib/i18n/types";

const LOCALES: { code: Locale; label: string }[] = [
  { code: "en", label: "English" },
  { code: "nl", label: "Nederlands" },
];

export function LangSwitcher() {
  const { locale, setLocale, t } = useLocale();

  return (
    <div className="footer-lang">
      <p className="footer-label">{t.hero.langLabel}</p>
      <div className="footer-lang-options" role="group" aria-label={t.hero.langLabel}>
        {LOCALES.map(({ code, label }, index) => (
          <span key={code} className="footer-lang-item">
            {index > 0 && (
              <span className="footer-lang-sep" aria-hidden>
                /
              </span>
            )}
            <button
              type="button"
              onClick={() => setLocale(code)}
              className={`footer-lang-btn${locale === code ? " footer-lang-btn--active" : ""}`}
              aria-pressed={locale === code}
            >
              {label}
            </button>
          </span>
        ))}
      </div>
    </div>
  );
}
