import type { ReactNode } from "react";
import SubpageHero from "./SubpageHero";

const pages = {
  about: {
    label: "À propos",
    title: "Un parcours entre technologie, créativité et service.",
    intro:
      "Ingénieur de travaux informatiques en génie logiciel, je m'intéresse à la conception de solutions numériques utiles et à la façon dont la technologie peut répondre aux besoins réels.",
    sectionKicker: "Mon parcours",
    sectionTitle: "Des expériences complémentaires.",
    cards: [
      {
        title: "Formation",
        text: "Ingénieur de travaux en génie logiciel à l’IAI-Cameroun (2025–2026), après un DUT en informatique.",
      },
      {
        title: "Création et web",
        text: "Expériences en création de sites web et de flyers, notamment chez PROREC SARL et autour de l’emploi des jeunes.",
      },
      {
        title: "Expériences terrain",
        text: "Accueil et orientation des jeunes au MINEFOP, enseignement au Collège Intac Bependa et stage au Centre de Santé Baleng Grace.",
      },
    ],
    technologies: [],
    extraTitle: "Mes repères de travail",
    extraCards: [
      { title: "Comprendre le besoin", text: "Partir du contexte et des attentes des personnes concernées." },
      { title: "Clarifier l’information", text: "Organiser les contenus pour les rendre plus simples à parcourir." },
      { title: "Continuer d’apprendre", text: "Faire évoluer mes compétences en génie logiciel et en création numérique." },
    ],
  },
  design: {
    label: "Design",
    title: "Des visuels clairs, pensés pour leur public.",
    intro:
      "Le design associe hiérarchie visuelle, composition et simplicité d’usage. Mon parcours comprend la création de flyers, la mise en page et le travail d’interfaces.",
    sectionKicker: "Outils et savoir-faire",
    sectionTitle: "Créer avec méthode.",
    cards: [
      { title: "Photoshop", text: "Retouche et composition d’images pour des supports numériques et imprimés." },
      { title: "Illustrator", text: "Création vectorielle, formes, pictogrammes et éléments d’identité." },
      { title: "Figma", text: "Maquettes d’interfaces et exploration de parcours utilisateur." },
      { title: "InDesign", text: "Mise en page et organisation de contenus pour des documents visuels." },
    ],
    technologies: ["Adobe Photoshop", "Adobe Illustrator", "Figma", "Adobe InDesign"],
    extraTitle: "",
    extraCards: [],
  },
  application: {
    label: "Application",
    title: "Du besoin métier à une expérience applicative.",
    intro:
      "Je développe mes compétences en génie logiciel et en création d’applications web et mobiles, de l’interface aux fonctionnalités.",
    sectionKicker: "Compétences",
    sectionTitle: "Des bases en développement.",
    cards: [
      { title: "Interfaces web", text: "JavaScript et Next.js pour construire des interfaces interactives et adaptables." },
      { title: "Applications mobiles", text: "React Native pour explorer la création d’expériences mobiles." },
      { title: "Logique applicative", text: "Node.js, Python, PHP et Laravel figurent dans les technologies de mon parcours." },
    ],
    technologies: ["JavaScript", "Next.js", "React Native", "Node.js", "Python", "PHP", "Laravel"],
    extraTitle: "Une démarche structurée",
    extraCards: [
      { title: "Analyser", text: "Identifier le besoin et les fonctionnalités attendues." },
      { title: "Concevoir", text: "Organiser les écrans et le parcours de l’utilisateur." },
      { title: "Développer", text: "Assembler l’interface et la logique de l’application." },
    ],
  },
  website: {
    label: "Site web",
    title: "Des sites web accessibles sur tous les écrans.",
    intro:
      "Je travaille sur la structure, le style et les fonctionnalités des sites web avec HTML, CSS, PHP et Laravel.",
    sectionKicker: "Expériences web",
    sectionTitle: "Des projets ancrés dans des besoins réels.",
    cards: [
      {
        title: "Sites web",
        text: "La création de sites web fait partie des expériences mentionnées dans mon parcours professionnel.",
      },
      {
        title: "Communication numérique",
        text: "Création de flyers et de contenus pour des pages Facebook, TikTok et YouTube lors d’expériences en entreprise.",
      },
      {
        title: "Expérience emploi jeunes",
        text: "Participation à la création d’un site web pour le bureau municipal de l’emploi des jeunes.",
      },
    ],
    technologies: ["HTML", "CSS", "PHP", "Laravel", "Responsive design"],
    extraTitle: "Les fondamentaux d’un site",
    extraCards: [
      { title: "Structure claire", text: "Des pages organisées pour faciliter la compréhension des contenus." },
      { title: "Interface adaptable", text: "Une présentation pensée pour les écrans mobiles et ordinateurs." },
      { title: "Fonctionnalités utiles", text: "Des interactions adaptées aux objectifs du site." },
    ],
  },
} as const;

type PortfolioSubpageKey = keyof typeof pages;

export default function PortfolioSubpage({
  page,
  children,
}: {
  page: PortfolioSubpageKey;
  children?: ReactNode;
}) {
  const content = pages[page];

  return (
    <main className="portfolio-page">
      <SubpageHero label={content.label} />

      {children}

      {page === "about" ? <SubpageDetails content={content} /> : null}
    </main>
  );
}

function SubpageDetails({
  content,
}: {
  content: (typeof pages)[PortfolioSubpageKey];
}) {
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
              <h3>Technologies et outils</h3>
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
              <p className="section-kicker">En pratique</p>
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
