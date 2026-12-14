"use client";

import { useLang, useSetLang, useT } from "../lib/i18n";
import { siteMessages } from "../lib/messages/site";

const options = [
  { lang: "fr", label: "FR" },
  { lang: "en", label: "EN" },
] as const;

export default function LanguageToggle() {
  const lang = useLang();
  const setLang = useSetLang();
  const t = useT(siteMessages);

  return (
    <div className="nav-tool lang-toggle" role="group" aria-label={t("tools.language")}>
      {options.map((option) => (
        <button
          aria-pressed={lang === option.lang}
          className={`lang-option${lang === option.lang ? " is-active" : ""}`}
          key={option.lang}
          onClick={() => setLang(option.lang)}
          type="button"
        >
          {option.label}
        </button>
      ))}
    </div>
  );
}
