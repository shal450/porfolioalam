"use client";

import Image from "next/image";
import Link from "next/link";
import { useT, type Messages } from "../lib/i18n";
import { aboutMessages } from "../lib/messages/about";
import { siteMessages } from "../lib/messages/site";
import SubpageHero from "./SubpageHero";

const messages: Messages = { ...siteMessages, ...aboutMessages };

function ArrowIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" width="18" height="18">
      <path
        d="M5 12h14M13 6l6 6-6 6"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default function AboutPageContent() {
  const t = useT(messages);

  return (
    <>
      <SubpageHero label={t("page.about")} />

      <section className="about about-page-section" id="apropos">
        <div className="container about-grid">
          <div className="about-copy">
            <div className="section-heading">
              <h1>
                {t("about.titleLine1")}
                <br />
                <span>{t("about.titleLine2")}</span>
              </h1>
            </div>
            <div className="hero-dots" aria-hidden="true">
              <span />
              <span />
              <span />
              <span />
              <span />
            </div>
            <div className="about-lead">
              <p>{t("about.p1")}</p>
              <p>{t("about.p2")}</p>
            </div>
            <Link className="about-more-link" href="/contact">
              {t("about.contact")} <ArrowIcon />
            </Link>
          </div>
          <div className="about-visual">
            <Image
              src="/image 2.jpg"
              alt={t("about.imageAlt")}
              fill
              sizes="(max-width: 760px) 100vw, 50vw"
            />
          </div>
        </div>
      </section>
    </>
  );
}
