"use client";

import Link from "next/link";
import { useT } from "../lib/i18n";
import { siteMessages } from "../lib/messages/site";

export default function SubpageHero({ label }: { label: string }) {
  const t = useT(siteMessages);

  return (
    <section className="subpage-hero">
      <div className="subpage-hero-content">
        <nav className="subpage-breadcrumb" aria-label={t("nav.breadcrumb")}>
          <ol>
            <li><Link href="/">{t("nav.home")}</Link></li>
            <li aria-hidden="true">›</li>
            <li aria-current="page">{label}</li>
          </ol>
        </nav>
        <h1>{label}</h1>
      </div>
    </section>
  );
}
