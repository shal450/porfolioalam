import Image from "next/image";
import Link from "next/link";
import ContactForm from "../components/ContactForm";
import TestimonialCard from "../components/TestimonialCard";

function ArrowIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" width="18" height="18">
      <path d="M5 12h14M13 6l6 6-6 6" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

const designProjects = [
  { title: "Flyer créatif", category: "Design graphique", preview: "FLYER\nCRÉATIF", style: "flyer" },
  { title: "Identité visuelle", category: "Branding", preview: "IDÉE\nDE MARQUE", style: "identity" },
  { title: "Affiche événementielle", category: "Communication", preview: "AFFICHE\nÉVÉNEMENT", style: "poster" },
  { title: "Interface mobile", category: "UI / UX", preview: "UI\nMOBILE", style: "mobile" },
  { title: "Dépliant publicitaire", category: "Mise en page", preview: "DÉPLIANT\nCRÉATIF", style: "brochure" },
  { title: "Logo vectoriel", category: "Illustration", preview: "LOGO\nVECTORIEL", style: "logo" },
];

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

const programmingProjects = [
  {
    title: "Site vitrine responsive",
    category: "Concept web · HTML / CSS",
    preview: "PRÉSENTEZ\nVOTRE ACTIVITÉ",
    description: "Concept de site responsive pour présenter une activité ou un service.",
    visual: "site",
    href: "/site-web",
  },
  {
    title: "Tableau de bord",
    category: "Concept application · Next.js",
    preview: "SUIVEZ\nVOTRE ACTIVITÉ",
    description: "Concept d’interface pour organiser des indicateurs et un suivi d’activité.",
    visual: "dashboard",
    href: "/application",
  },
  {
    title: "Application mobile",
    category: "Concept mobile · React Native",
    preview: "UNE EXPÉRIENCE\nDANS VOTRE POCHE",
    description: "Concept mobile avec navigation simple et informations essentielles.",
    visual: "mobile",
    href: "/application",
  },
  {
    title: "Portail de services",
    category: "Concept web · PHP / Laravel",
    preview: "SERVICES\nEN LIGNE",
    description: "Concept de portail web pour présenter des services et leurs informations.",
    visual: "portal",
    href: "/site-web",
  },
];

const testimonials = [
  {
    name: "Élodie M.",
    role: "Cliente fictive",
    quote: "Une identité visuelle claire et professionnelle. Les échanges ont été fluides du début à la fin.",
    details: "Le résultat a renforcé la cohérence de mes supports de communication.",
    rating: 5,
    avatar: 1,
  },
  {
    name: "Patrick N.",
    role: "Collaborateur fictif",
    quote: "Le site est simple à utiliser et l’accompagnement a rendu la mise en place très agréable.",
    details: "Les étapes ont été expliquées clairement et le rendu fonctionne bien sur mobile.",
    rating: 5,
    avatar: 2,
  },
  {
    name: "Sarah B.",
    role: "Responsable de projet fictive",
    quote: "Une bonne écoute et une attention particulière aux détails. Le résultat correspond bien au besoin.",
    details: "Les retours ont été pris en compte rapidement et les ajustements sont restés cohérents.",
    rating: 4,
    avatar: 3,
  },
] as const;

export default function Home() {
  return (
    <main className="home-page">
        <section className="hero section" id="accueil">
          <div className="hero-grid container">
            <div className="hero-copy">
              <div className="hero-dots" aria-hidden="true">
                <span /><span /><span /><span /><span />
              </div>
              <h1>ALAMA BALLONDONA <em>SHALOM</em></h1>
              <p className="hero-role">Ingénieur de travaux informatiques</p>
              <p className="hero-intro">Je conçois des solutions informatiques utiles, des interfaces soignées et des applications adaptées aux besoins des utilisateurs.</p>
              <div className="hero-actions">
                <Link className="button button-primary" href="/a-propos">Découvrir mon profil <ArrowIcon /></Link>
                <Link className="button button-secondary" href="/contact">Me contacter</Link>
              </div>
            </div>
            <div className="hero-visual">
              <div className="portrait-glow" aria-hidden="true" />
              <Image
                className="hero-portrait"
                src="/1796220736321.png"
                alt="Portrait d’ALAMA BALLONDONA SHALOM"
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
                <h2>Ingénieur logiciel,<br /><span>créatif et curieux.</span></h2>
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
              <Link className="about-more-link" href="/a-propos">
                En savoir plus sur mon parcours <ArrowIcon />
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

        <section className="design section" id="design">
          <div className="container">
            <div className="section-heading split-heading">
              <div><h2>Mes projets de design,<br /><span>en images.</span></h2></div>
              <p>Voici six aperçus provisoires. Ils pourront être remplacés par les images et les titres de tes réalisations.</p>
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
                    <span className="project-category">{project.category} · Aperçu temporaire</span>
                    <h3>{project.title}</h3>
                    <Link className="project-more" href="/design" aria-label={`Lire plus sur ${project.title}`}>
                      Lire plus <ArrowIcon />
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
                  <h2>Mes langages et<br /><span>technologies.</span></h2>
                </div>
                <p className="app-description">
                  Du développement web aux applications mobiles, je mobilise
                  les outils de mon parcours pour transformer des besoins en
                  expériences numériques fonctionnelles.
                </p>
                <p className="app-support">
                  Explore les technologies que j’utilise et que je continue
                  d’approfondir en génie logiciel.
                </p>
                <Link className="app-more-link" href="/application">
                  Découvrir mes compétences <ArrowIcon />
                </Link>
              </div>
              <div className="technology-orbit">
                <div className="orbit-ring orbit-ring-outer" aria-hidden="true" />
                <div className="orbit-ring orbit-ring-inner" aria-hidden="true" />
                <ul className="orbit-spinner" aria-label="Langages et technologies de mon parcours">
                  {appTechnologies.map((technology, index) => (
                    <li className={`orbit-position orbit-position-${index + 1}`} key={technology}>
                      <span className="orbit-label">{technology}</span>
                    </li>
                  ))}
                </ul>
                <div className="orbit-center">
                  <span aria-hidden="true">{"</>"}</span>
                  <strong>Génie<br />logiciel</strong>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="website section" id="site-web">
          <div className="container">
            <div className="section-heading split-heading">
              <div><h2>Du web au mobile,<br /><span>des idées qui prennent forme.</span></h2></div>
              <p>Quatre aperçus conceptuels pour présenter mes compétences en création de sites web et d’applications.</p>
            </div>
            <div className="program-project-grid">
              {programmingProjects.map((project, index) => (
                <article className="program-project-card" key={project.title}>
                  <div className={`program-preview program-preview-${project.visual}`} aria-hidden="true">
                    <span className="program-preview-label">Concept provisoire</span>
                    <div className="program-window">
                      <div className="program-browser-bar"><i /><i /><i /></div>
                      <div className="program-window-content">
                        <span className="program-window-index">0{index + 1} / PROJET</span>
                        <strong>{project.preview}</strong>
                        <div className="program-ui-lines"><i /><i /></div>
                        <div className="program-ui-cards"><i /><i /><i /></div>
                      </div>
                    </div>
                  </div>
                  <div className="program-project-copy">
                    <p className="program-project-category">{project.category} · Aperçu temporaire</p>
                    <h3>{project.title}</h3>
                    <p className="program-project-description">{project.description}</p>
                    <Link className="project-more" href={project.href} aria-label={`Lire plus sur ${project.title}`}>
                      Lire plus <ArrowIcon />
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
              <h2>Témoignages</h2>
              <p className="testimonial-notice">
                Exemples fictifs à remplacer par de vrais retours avant publication.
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
              <h2>Une idée ?<br /><span>Construisons-la.</span></h2>
              <p>Vous souhaitez échanger sur un projet, une collaboration ou une opportunité ? Écrivez-moi via ce formulaire de démonstration.</p>
            </div>
            <ContactForm />
          </div>
        </section>
    </main>
  );
}
