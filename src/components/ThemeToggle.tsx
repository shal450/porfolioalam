"use client";

import { useEffect, useLayoutEffect, useState } from "react";
import { useT } from "../lib/i18n";
import { siteMessages } from "../lib/messages/site";
import { applyTheme, readTheme, type Theme } from "../lib/theme";

const useIsomorphicLayoutEffect =
  typeof window !== "undefined" ? useLayoutEffect : useEffect;

function MoonIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" width="17" height="17">
      <path
        d="M20 14.4A8.4 8.4 0 0 1 9.6 4a8.5 8.5 0 1 0 10.4 10.4Z"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function SunIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" width="17" height="17">
      <circle cx="12" cy="12" r="4.2" fill="none" stroke="currentColor" strokeWidth="1.8" />
      <path
        d="M12 3v2.2M12 18.8V21M3 12h2.2M18.8 12H21M5.6 5.6l1.6 1.6M16.8 16.8l1.6 1.6M18.4 5.6l-1.6 1.6M7.2 16.8l-1.6 1.6"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
    </svg>
  );
}

export default function ThemeToggle() {
  const t = useT(siteMessages);
  const [theme, setTheme] = useState<Theme>("light");

  // Le thème est appliqué par le script d'amorçage : on relit l'état réel du document.
  useIsomorphicLayoutEffect(() => {
    setTheme(readTheme());
  }, []);

  const next: Theme = theme === "dark" ? "light" : "dark";
  const label = t(next === "dark" ? "tools.themeToDark" : "tools.themeToLight");

  return (
    <button
      aria-label={label}
      aria-pressed={theme === "dark"}
      className="nav-tool theme-toggle"
      onClick={() => {
        setTheme(next);
        applyTheme(next);
      }}
      title={label}
      type="button"
    >
      {theme === "dark" ? <SunIcon /> : <MoonIcon />}
    </button>
  );
}
