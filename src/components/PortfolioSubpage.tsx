"use client";

import type { ReactNode } from "react";
import { useLocalized, useT } from "../lib/i18n";
import { extraMessages } from "../lib/messages/extra";
import {
  subpagesContent,
  type SubpageContent,
  type SubpageKey,
} from "../lib/messages/subpages";
import SubpageHero from "./SubpageHero";

export default function PortfolioSubpage({
  page,
  children,
}: {
  page: SubpageKey;
  children?: ReactNode;
}) {
  const content = useLocalized(subpagesContent)[page];

  return (
    <main className="portfolio-page">
      <SubpageHero label={content.label} />

      {children}

      {page === "about" ? <SubpageDetails content={content} /> : null}
    </main>
  );
}

function SubpageDetails({ content }: { content: SubpageContent }) {
  const t = useT(extraMessages);

  return (
    <>
      <section className="subpage-content">
        <div className="container">
          <div className="section-heading">
            <p className="section-kicker">{content.sectionKicker}</p>
            <h2>{content.sectionTitle}</h2>
          </div>
          <div className={`subpage-card-grid${content.cards.length === 4 ? " subpage-card-grid-tools" : ""}`}>
            {content.cards.map((card, index) => (
              <article className="subpage-card" key={card.title}>
                <span className="subpage-card-number">{String(index + 1).padStart(2, "0")}</span>
                <h3>{card.title}</h3>
                <p>{card.text}</p>
              </article>
            ))}
          </div>
          {content.technologies.length > 0 && (
            <div className="subpage-skill-group">
              <h3>{t("sub.technologiesTools")}</h3>
              <div className="subpage-skill-tags">
                {content.technologies.map((technology) => (
                  <span key={technology}>{technology}</span>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      {content.extraCards.length > 0 && (
        <section className="subpage-extra">
          <div className="container">
            <div className="section-heading">
              <p className="section-kicker">{t("sub.inPractice")}</p>
              <h2>{content.extraTitle}</h2>
            </div>
            <div className="subpage-card-grid">
              {content.extraCards.map((card) => (
                <article className="subpage-extra-card" key={card.title}>
                  <h3>{card.title}</h3>
                  <p>{card.text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
