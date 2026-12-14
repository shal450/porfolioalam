"use client";

import Link from "next/link";
import { useT } from "../lib/i18n";
import { siteMessages } from "../lib/messages/site";
import ProfileMark from "./ProfileMark";
import SocialLinks from "./SocialLinks";

function ArrowIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" width="18" height="18">
      <path d="M5 12h14M13 6l6 6-6 6" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

const exploreLinks = [
  { key: "nav.about", href: "/a-propos" },
  { key: "nav.design", href: "/design" },
  { key: "nav.application", href: "/application" },
  { key: "nav.website", href: "/site-web" },
];

export default function SiteFooter() {
  const t = useT(siteMessages);

  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-main">
          <div className="footer-about">
            <Link className="brand footer-brand" href="/">
              <ProfileMark />
              <span className="brand-name">ALAMA BALONDONA<br /><strong>SHALOM</strong></span>
            </Link>
            <p>{t("footer.intro")}</p>
          </div>

          <nav className="footer-column" aria-label={t("footer.exploreLabel")}>
            <h2>{t("footer.explore")}</h2>
            {exploreLinks.map((item) => (
              <Link href={item.href} key={item.href}>{t(item.key)}</Link>
            ))}
          </nav>

          <div className="footer-column">
            <h2>{t("footer.contact")}</h2>
            <p>{t("footer.contactText")}</p>
            <Link className="footer-contact-link" href="/contact">{t("footer.contactForm")} <ArrowIcon /></Link>
            <small>{t("footer.contactDemo")}</small>
          </div>

          <div className="footer-column footer-socials">
            <h2>{t("footer.socials")}</h2>
            <SocialLinks className="social-links-footer" />
          </div>

          <div className="footer-column footer-legal">
            <h2>{t("footer.info")}</h2>
            <p>{t("footer.infoText")}</p>
            <Link href="/contact">{t("footer.contactMe")}</Link>
          </div>
        </div>

        <div className="footer-bottom">
          <p>{t("footer.rights")}</p>
          <Link href="/">{t("footer.backHome")} <span aria-hidden="true">↑</span></Link>
        </div>
      </div>
    </footer>
  );
}
