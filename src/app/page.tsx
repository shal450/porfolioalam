"use client";

import Image from "next/image";
import Link from "next/link";
import ContactForm from "../components/ContactForm";
import TestimonialCard from "../components/TestimonialCard";
import { useT, useLocalized } from "../lib/i18n";
import {
  homeMessages,
  homeDesignProjects,
  homeProgrammingProjects,
  homeTestimonials,
} from "../lib/messages/home";

function ArrowIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" width="18" height="18">
      <path d="M5 12h14M13 6l6 6-6 6" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

const appTechnologies = [
  "HTML / CSS",
  "JavaScript",
  "PHP",
  "Python",
  "Laravel",
  "Next.js",
  "Node.js",
  "React Native",
];

export default function Home() {
  const t = useT(homeMessages);
  const designProjects = useLocalized(homeDesignProjects);
  const programmingProjects = useLocalized(homeProgrammingProjects);
  const testimonials = useLocalized(homeTestimonials);

  return (
    <main className="home-page">
        <section className="hero section" id="accueil">
          <div className="hero-grid container">
            <div className="hero-copy">
              <div className="hero-dots" aria-hidden="true">
                <span /><span /><span /><span /><span />
              </div>
              <h1>ALAMA BALONDONA <em>SHALOM</em></h1>
              <p className="hero-role">{t("home.heroRole")}</p>
              <p className="hero-intro">{t("home.heroIntro")}</p>
              <div className="hero-actions">
                <Link className="button button-primary" href="/a-propos">{t("home.ctaProfile")} <ArrowIcon /></Link>
                <Link className="button button-secondary" href="/contact">{t("home.ctaContact")}</Link>
              </div>
            </div>
            <div className="hero-visual">
              <div className="portrait-glow" aria-hidden="true" />
              <Image
                className="hero-portrait"
                src="/1796220736321.png"
                alt={t("home.heroPortraitAlt")}
                fill
                sizes="(max-width: 760px) 90vw, 48vw"
                preload
              />
            </div>
          </div>
        </section>

        <section className="about section" id="apropos">
          <div className="container about-grid">
            <div className="about-copy">
              <div className="section-heading">
                <h2>{t("home.aboutTitleLine1")}<br /><span>{t("home.aboutTitleLine2")}</span></h2>
              </div>
              <div className="about-lead">
                <p>
                  {t("home.aboutP1")}
                </p>
                <p>
                  {t("home.aboutP2")}
                </p>
              </div>
              <Link className="about-more-link" href="/a-propos">
                {t("home.aboutMore")} <ArrowIcon />
              </Link>
            </div>
            <div className="about-visual">
              <Image
                src="/image 2.jpg"
                alt={t("home.aboutImageAlt")}
                fill
                sizes="(max-width: 760px) 100vw, 50vw"
              />
            </div>
          </div>
        </section>

        <section className="design section" id="design">
          <div className="container">
            <div className="section-heading split-heading">
              <div><h2>{t("home.designTitleLine1")}<br /><span>{t("home.designTitleLine2")}</span></h2></div>
              <p>{t("home.designIntro")}</p>
            </div>
            <div className="project-grid">
              {designProjects.map((project, index) => (
                <article className="project-card" key={project.title}>
                  <div className={`project-art project-art-${project.style}`} aria-hidden="true">
                    <span className="project-art-index">0{index + 1}</span>
                    <span className="project-art-shape" />
                    <strong>{project.preview}</strong>
                  </div>
                  <div className="project-card-copy">
                    <span className="project-category">{project.category} · {t("home.designTemporary")}</span>
                    <h3>{project.title}</h3>
                    <Link className="project-more" href="/design" aria-label={t("home.readMoreAbout", { title: project.title })}>
                      {t("home.readMore")} <ArrowIcon />
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="application section" id="application">
          <div className="container">
            <div className="app-layout">
              <div className="app-copy">
                <div className="section-heading">
                  <h2>{t("home.appTitleLine1")}<br /><span>{t("home.appTitleLine2")}</span></h2>
                </div>
                <p className="app-description">
                  {t("home.appDescription")}
                </p>
                <p className="app-support">
                  {t("home.appSupport")}
                </p>
                <Link className="app-more-link" href="/application">
                  {t("home.appMore")} <ArrowIcon />
                </Link>
              </div>
              <div className="technology-orbit">
                <div className="orbit-ring orbit-ring-outer" aria-hidden="true" />
                <div className="orbit-ring orbit-ring-inner" aria-hidden="true" />
                <ul className="orbit-spinner" aria-label={t("home.orbitLabel")}>
                  {appTechnologies.map((technology, index) => (
                    <li className={`orbit-position orbit-position-${index + 1}`} key={technology}>
                      <span className="orbit-label">{technology}</span>
                    </li>
                  ))}
                </ul>
                <div className="orbit-center">
                  <span aria-hidden="true">{"</>"}</span>
                  <strong>{t("home.orbitCoreLine1")}<br />{t("home.orbitCoreLine2")}</strong>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="website section" id="site-web">
          <div className="container">
            <div className="section-heading split-heading">
              <div><h2>{t("home.webTitleLine1")}<br /><span>{t("home.webTitleLine2")}</span></h2></div>
              <p>{t("home.webIntro")}</p>
            </div>
            <div className="program-project-grid">
              {programmingProjects.map((project, index) => (
                <article className="program-project-card" key={project.title}>
                  <div className={`program-preview program-preview-${project.visual}`} aria-hidden="true">
                    <span className="program-preview-label">{t("home.conceptLabel")}</span>
                    <div className="program-window">
                      <div className="program-browser-bar"><i /><i /><i /></div>
                      <div className="program-window-content">
                        <span className="program-window-index">0{index + 1} / {t("home.projectWord")}</span>
                        <strong>{project.preview}</strong>
                        <div className="program-ui-lines"><i /><i /></div>
                        <div className="program-ui-cards"><i /><i /><i /></div>
                      </div>
                    </div>
                  </div>
                  <div className="program-project-copy">
                    <p className="program-project-category">{project.category} · {t("home.designTemporary")}</p>
                    <h3>{project.title}</h3>
                    <p className="program-project-description">{project.description}</p>
                    <Link className="project-more" href={project.href} aria-label={t("home.readMoreAbout", { title: project.title })}>
                      {t("home.readMore")} <ArrowIcon />
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="testimonials section" id="temoignages">
          <div className="container">
            <div className="section-heading">
              <h2>{t("home.testimonialsTitle")}</h2>
              <p className="testimonial-notice">
                {t("home.testimonialsNotice")}
              </p>
            </div>
            <div className="testimonial-grid">
              {testimonials.map((testimonial) => (
                <TestimonialCard key={testimonial.name} testimonial={testimonial} />
              ))}
            </div>
          </div>
        </section>

        <section className="contact section" id="contact">
          <div className="container contact-grid">
            <div className="contact-copy">
              <h2>{t("home.contactTitleLine1")}<br /><span>{t("home.contactTitleLine2")}</span></h2>
              <p>{t("home.contactIntro")}</p>
            </div>
            <ContactForm />
          </div>
        </section>
    </main>
  );
}
