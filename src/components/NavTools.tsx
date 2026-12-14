"use client";

import LanguageToggle from "./LanguageToggle";
import ThemeToggle from "./ThemeToggle";

export default function NavTools() {
  return (
    <div className="nav-tools">
      <ThemeToggle />
      <LanguageToggle />
    </div>
  );
}
