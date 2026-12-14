import { Suspense } from "react";
import Image from "next/image";
import Link from "next/link";
import ServicesSection from "../../components/ServicesSection";
import SubpageHero from "../../components/SubpageHero";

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

export default function AboutPage() {
  return (
    <main className="portfolio-page about-page">
      <SubpageHero label="À propos" />

      <section className="about about-page-section" id="apropos">
        <div className="container about-grid">
          <div className="about-copy">
            <div className="section-heading">
              <h1>
                Ingénieur logiciel,
                <br />
                <span>créatif et curieux.</span>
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
              <p>
                Ingénieur de travaux informatiques en génie logiciel, je
                m’intéresse à la création de solutions claires, fiables et
                adaptées aux besoins des utilisateurs.
              </p>
              <p>
                Mon parcours associe développement web, conception graphique
                et expériences de terrain. J’aime transformer des idées en
                expériences numériques utiles, apprendre de nouvelles
                technologies et faire progresser chaque projet avec méthode.
              </p>
            </div>
            <Link className="about-more-link" href="/contact">
              Me contacter <ArrowIcon />
            </Link>
          </div>
          <div className="about-visual">
            <Image
              src="/image 2.jpg"
              alt="Ordinateur affichant du code pendant le travail de développement"
              fill
              sizes="(max-width: 760px) 100vw, 50vw"
            />
          </div>
        </div>
      </section>

      <Suspense fallback={null}>
        <ServicesSection />
      </Suspense>
    </main>
  );
}
