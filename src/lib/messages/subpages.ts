import type { Localized } from "../i18n";

export type SubpageCard = { title: string; text: string };
export type SubpageContent = {
  label: string;
  title: string;
  intro: string;
  sectionKicker: string;
  sectionTitle: string;
  cards: SubpageCard[];
  technologies: string[];
  extraTitle: string;
  extraCards: SubpageCard[];
};
export type SubpageKey = "about" | "design" | "application" | "website";

export const subpagesContent: Localized<Record<SubpageKey, SubpageContent>> = {
  fr: {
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
  },
  en: {
    about: {
      label: "About",
      title: "A journey between technology, creativity and service.",
      intro:
        "As a software engineering graduate, I am interested in designing useful digital solutions and in how technology can meet real needs.",
      sectionKicker: "My background",
      sectionTitle: "Complementary experiences.",
      cards: [
        {
          title: "Education",
          text: "Computer engineering degree at IAI-Cameroun (2025–2026), following a DUT (two-year technical degree) in computer science.",
        },
        {
          title: "Design and web",
          text: "Experience building websites and flyers, notably at PROREC SARL and around youth employment.",
        },
        {
          title: "Field experience",
          text: "Welcoming and guiding young people at MINEFOP, teaching at Collège Intac Bependa and an internship at Centre de Santé Baleng Grace.",
        },
      ],
      technologies: [],
      extraTitle: "My working principles",
      extraCards: [
        { title: "Understand the need", text: "Start from the context and the expectations of the people involved." },
        { title: "Clarify the information", text: "Organize content to make it easier to browse." },
        { title: "Keep learning", text: "Continuously develop my software engineering and digital design skills." },
      ],
    },
    design: {
      label: "Design",
      title: "Clear visuals designed for their audience.",
      intro:
        "Design combines visual hierarchy, composition and ease of use. My experience includes creating flyers, page layout and interface work.",
      sectionKicker: "Tools and skills",
      sectionTitle: "Creating with method.",
      cards: [
        { title: "Photoshop", text: "Image retouching and composition for digital and printed media." },
        { title: "Illustrator", text: "Vector creation, shapes, icons and identity elements." },
        { title: "Figma", text: "Interface mockups and exploration of user journeys." },
        { title: "InDesign", text: "Page layout and content organization for visual documents." },
      ],
      technologies: ["Adobe Photoshop", "Adobe Illustrator", "Figma", "Adobe InDesign"],
      extraTitle: "",
      extraCards: [],
    },
    application: {
      label: "Applications",
      title: "From a business need to an app experience.",
      intro:
        "I am developing my skills in software engineering and in building web and mobile applications, from the interface to the features.",
      sectionKicker: "Skills",
      sectionTitle: "Foundations in development.",
      cards: [
        { title: "Web interfaces", text: "JavaScript and Next.js to build interactive and responsive interfaces." },
        { title: "Mobile applications", text: "React Native to explore building mobile experiences." },
        { title: "Application logic", text: "Node.js, Python, PHP and Laravel are among the technologies in my background." },
      ],
      technologies: ["JavaScript", "Next.js", "React Native", "Node.js", "Python", "PHP", "Laravel"],
      extraTitle: "A structured approach",
      extraCards: [
        { title: "Analyze", text: "Identify the need and the expected features." },
        { title: "Design", text: "Organize the screens and the user journey." },
        { title: "Develop", text: "Assemble the interface and the application logic." },
      ],
    },
    website: {
      label: "Websites",
      title: "Websites accessible on every screen.",
      intro:
        "I work on the structure, style and features of websites using HTML, CSS, PHP and Laravel.",
      sectionKicker: "Web experience",
      sectionTitle: "Projects grounded in real needs.",
      cards: [
        {
          title: "Websites",
          text: "Building websites is part of the experience mentioned in my professional background.",
        },
        {
          title: "Digital communication",
          text: "Creating flyers and content for Facebook, TikTok and YouTube pages during company experience.",
        },
        {
          title: "Youth employment experience",
          text: "Contributed to building a website for the municipal youth employment office.",
        },
      ],
      technologies: ["HTML", "CSS", "PHP", "Laravel", "Responsive design"],
      extraTitle: "The fundamentals of a website",
      extraCards: [
        { title: "Clear structure", text: "Pages organized to make the content easier to understand." },
        { title: "Responsive interface", text: "A layout designed for mobile screens and computers." },
        { title: "Useful features", text: "Interactions tailored to the goals of the site." },
      ],
    },
  },
};
