"use client";

import Link from "next/link";
import { Suspense } from "react";
import ActiveNavLink from "./ActiveNavLink";
import ProfileMark from "./ProfileMark";

const navItems = [
  ["Accueil", "/"],
  ["À propos", "/a-propos"],
  ["Design", "/design"],
  ["Application", "/application"],
  ["Site web", "/site-web"],
  ["Contact", "/contact"],
];

export default function SiteHeader() {
  return (
    <header className="site-header">
      <div className="nav-shell">
        <Link className="brand" href="/" aria-label="ALAMA BALLONDONA SHALOM, accueil">
          <ProfileMark />
          <span className="brand-name">ALAMA BALLONDONA<br /><strong>SHALOM</strong></span>
        </Link>
        <Suspense
          fallback={
            <Link className="header-login" href="/connexion">
              Se connecter
            </Link>
          }
        >
          <ActiveNavLink className="header-login" href="/connexion">
            Se connecter
          </ActiveNavLink>
        </Suspense>
        <nav id="primary-navigation" className="main-nav" aria-label="Navigation principale">
          {navItems.map(([label, href]) => (
            <Suspense key={href} fallback={<Link href={href}>{label}</Link>}>
              <ActiveNavLink href={href}>{label}</ActiveNavLink>
            </Suspense>
          ))}
          <Suspense
            fallback={
              <Link className="login-link" href="/connexion">
                Se connecter
              </Link>
            }
          >
            <ActiveNavLink className="login-link" href="/connexion">
              Se connecter
            </ActiveNavLink>
          </Suspense>
        </nav>
      </div>
    </header>
  );
}
