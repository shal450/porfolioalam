"use client";

import Link from "next/link";
import ContactForm from "../../components/ContactForm";
import SocialLinks from "../../components/SocialLinks";
import SubpageHero from "../../components/SubpageHero";
import { useT } from "../../lib/i18n";
import { siteMessages } from "../../lib/messages/site";
import { contactMessages } from "../../lib/messages/contact";

export default function ContactPage() {
  const t = useT(siteMessages);
  const tc = useT(contactMessages);

  return (
    <main className="portfolio-page">
      <SubpageHero label={t("page.contact")} />

      <section className="contact section contact-route">
        <div className="container contact-grid">
          <div className="contact-copy">
            <p className="section-kicker">{tc("contactPage.kicker")}</p>
            <h1>{tc("contactPage.titleLine1")}<br /><span>{tc("contactPage.titleLine2")}</span></h1>
            <p>{tc("contactPage.intro")}</p>
            <div className="contact-brief">
              <h2>{tc("contactPage.briefTitle")}</h2>
              <ul>
                <li>{tc("contactPage.briefItem1")}</li>
                <li>{tc("contactPage.briefItem2")}</li>
                <li>{tc("contactPage.briefItem3")}</li>
              </ul>
            </div>
            <div className="contact-socials">
              <h2>{tc("contactPage.socialsTitle")}</h2>
              <SocialLinks className="social-links-contact" />
            </div>
            <p className="contact-demo-note">{tc("contactPage.demoNote")}</p>
            <Link className="contact-back-link" href="/">{tc("contactPage.backHome")}</Link>
          </div>
          <ContactForm showHeader />
        </div>
      </section>
    </main>
  );
}
