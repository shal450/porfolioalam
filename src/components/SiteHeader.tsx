"use client";

import Link from "next/link";
import { Suspense } from "react";
import { useT } from "../lib/i18n";
import { siteMessages } from "../lib/messages/site";
import ActiveNavLink from "./ActiveNavLink";
import NavTools from "./NavTools";
import ProfileMark from "./ProfileMark";

const navItems = [
  { key: "nav.home", href: "/" },
  { key: "nav.about", href: "/a-propos" },
  { key: "nav.design", href: "/design" },
  { key: "nav.application", href: "/application" },
  { key: "nav.website", href: "/site-web" },
  { key: "nav.contact", href: "/contact" },
];

export default function SiteHeader() {
  const t = useT(siteMessages);

  return (
    <header className="site-header">
      <div className="nav-shell">
        <Link className="brand" href="/" aria-label={t("nav.brand")}>
          <ProfileMark />
          <span className="brand-name">ALAMA BALONDONA<br /><strong>SHALOM</strong></span>
        </Link>
        <Suspense
          fallback={
            <Link className="header-login" href="/connexion">
              {t("nav.login")}
            </Link>
          }
        >
          <ActiveNavLink className="header-login" href="/connexion">
            {t("nav.login")}
          </ActiveNavLink>
        </Suspense>
        <div className="nav-end">
          <NavTools />
          <nav id="primary-navigation" className="main-nav" aria-label={t("nav.main")}>
            {navItems.map((item) => (
              <Suspense
                key={item.href}
                fallback={
                  <Link href={item.href}>{t(item.key)}</Link>
                }
              >
                <ActiveNavLink href={item.href}>{t(item.key)}</ActiveNavLink>
              </Suspense>
            ))}
            <Suspense
              fallback={
                <Link className="login-link" href="/connexion">
                  {t("nav.login")}
                </Link>
              }
            >
              <ActiveNavLink className="login-link" href="/connexion">
                {t("nav.login")}
              </ActiveNavLink>
            </Suspense>
          </nav>
        </div>
      </div>
    </header>
  );
}
