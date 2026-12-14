import type { Localized, Messages } from "../i18n";

/** Textes de la page d'accueil et du composant témoignage. */
export const homeMessages: Messages = {
  "home.heroRole": { fr: "Ingénieur de travaux informatiques", en: "Computer engineering graduate" },
  "home.heroIntro": {
    fr: "Je conçois des solutions informatiques utiles, des interfaces soignées et des applications adaptées aux besoins des utilisateurs.",
    en: "I design useful IT solutions, polished interfaces and applications tailored to users’ needs.",
  },
  "home.ctaProfile": { fr: "Découvrir mon profil", en: "Discover my profile" },
  "home.ctaContact": { fr: "Me contacter", en: "Contact me" },
  "home.heroPortraitAlt": { fr: "Portrait d’ALAMA BALONDONA SHALOM", en: "Portrait of ALAMA BALONDONA SHALOM" },

  "home.aboutTitleLine1": { fr: "Ingénieur logiciel,", en: "A software engineer," },
  "home.aboutTitleLine2": { fr: "créatif et curieux.", en: "creative and curious." },
  "home.aboutP1": {
    fr: "Ingénieur de travaux informatiques en génie logiciel, je m’intéresse à la création de solutions claires, fiables et adaptées aux besoins des utilisateurs.",
    en: "A computer engineering graduate in software engineering, I am interested in creating clear, reliable solutions tailored to users’ needs.",
  },
  "home.aboutP2": {
    fr: "Mon parcours associe développement web, conception graphique et expériences de terrain. J’aime transformer des idées en expériences numériques utiles, apprendre de nouvelles technologies et faire progresser chaque projet avec méthode.",
    en: "My background combines web development, graphic design and hands-on experience. I enjoy turning ideas into useful digital experiences, learning new technologies and moving each project forward methodically.",
  },
  "home.aboutMore": { fr: "En savoir plus sur mon parcours", en: "Learn more about my journey" },
  "home.aboutImageAlt": {
    fr: "Ordinateur affichant du code pendant le travail de développement",
    en: "Computer displaying code during development work",
  },

  "home.designTitleLine1": { fr: "Mes projets de design,", en: "My design projects," },
  "home.designTitleLine2": { fr: "en images.", en: "in pictures." },
  "home.designIntro": {
    fr: "Voici six aperçus provisoires. Ils pourront être remplacés par les images et les titres de tes réalisations.",
    en: "Here are six temporary previews. They can be replaced by the images and titles of your work.",
  },
  "home.designTemporary": { fr: "Aperçu temporaire", en: "Temporary preview" },
  "home.readMore": { fr: "Lire plus", en: "Read more" },
  "home.readMoreAbout": { fr: "Lire plus sur {title}", en: "Read more about {title}" },

  "home.appTitleLine1": { fr: "Mes langages et", en: "My languages and" },
  "home.appTitleLine2": { fr: "technologies.", en: "technologies." },
  "home.appDescription": {
    fr: "Du développement web aux applications mobiles, je mobilise les outils de mon parcours pour transformer des besoins en expériences numériques fonctionnelles.",
    en: "From web development to mobile apps, I use the tools from my background to turn needs into functional digital experiences.",
  },
  "home.appSupport": {
    fr: "Explore les technologies que j’utilise et que je continue d’approfondir en génie logiciel.",
    en: "Explore the technologies I use and keep deepening in software engineering.",
  },
  "home.appMore": { fr: "Découvrir mes compétences", en: "Discover my skills" },
  "home.orbitLabel": {
    fr: "Langages et technologies de mon parcours",
    en: "Languages and technologies from my background",
  },
  "home.orbitCoreLine1": { fr: "Génie", en: "Software" },
  "home.orbitCoreLine2": { fr: "logiciel", en: "engineering" },

  "home.webTitleLine1": { fr: "Du web au mobile,", en: "From web to mobile," },
  "home.webTitleLine2": { fr: "des idées qui prennent forme.", en: "ideas that take shape." },
  "home.webIntro": {
    fr: "Quatre aperçus conceptuels pour présenter mes compétences en création de sites web et d’applications.",
    en: "Four concept previews to showcase my skills in building websites and applications.",
  },
  "home.conceptLabel": { fr: "Concept provisoire", en: "Temporary concept" },
  "home.projectWord": { fr: "PROJET", en: "PROJECT" },

  "home.testimonialsTitle": { fr: "Témoignages", en: "Testimonials" },
  "home.testimonialsNotice": {
    fr: "Exemples fictifs à remplacer par de vrais retours avant publication.",
    en: "Fictional examples to be replaced by real feedback before publication.",
  },
  "home.readLess": { fr: "Lire moins", en: "Read less" },
  "home.ratingAria": { fr: "{rating} étoiles sur 5", en: "{rating} out of 5 stars" },
  "home.avatarAria": { fr: "Avatar illustré de {name}", en: "Illustrated avatar of {name}" },

  "home.contactTitleLine1": { fr: "Une idée ?", en: "An idea?" },
  "home.contactTitleLine2": { fr: "Construisons-la.", en: "Let’s build it." },
  "home.contactIntro": {
    fr: "Vous souhaitez échanger sur un projet, une collaboration ou une opportunité ? Écrivez-moi via ce formulaire de démonstration.",
    en: "Would you like to discuss a project, a collaboration or an opportunity? Write to me using this demo form.",
  },
};

export type HomeDesignProject = { title: string; category: string; preview: string; style: string };

export const homeDesignProjects: Localized<HomeDesignProject[]> = {
  fr: [
    { title: "Flyer créatif", category: "Design graphique", preview: "FLYER\nCRÉATIF", style: "flyer" },
    { title: "Identité visuelle", category: "Branding", preview: "IDÉE\nDE MARQUE", style: "identity" },
    { title: "Affiche événementielle", category: "Communication", preview: "AFFICHE\nÉVÉNEMENT", style: "poster" },
    { title: "Interface mobile", category: "UI / UX", preview: "UI\nMOBILE", style: "mobile" },
    { title: "Dépliant publicitaire", category: "Mise en page", preview: "DÉPLIANT\nCRÉATIF", style: "brochure" },
    { title: "Logo vectoriel", category: "Illustration", preview: "LOGO\nVECTORIEL", style: "logo" },
  ],
  en: [
    { title: "Creative flyer", category: "Graphic design", preview: "CREATIVE\nFLYER", style: "flyer" },
    { title: "Visual identity", category: "Branding", preview: "BRAND\nIDEA", style: "identity" },
    { title: "Event poster", category: "Communication", preview: "EVENT\nPOSTER", style: "poster" },
    { title: "Mobile interface", category: "UI / UX", preview: "MOBILE\nUI", style: "mobile" },
    { title: "Advertising brochure", category: "Page layout", preview: "CREATIVE\nBROCHURE", style: "brochure" },
    { title: "Vector logo", category: "Illustration", preview: "VECTOR\nLOGO", style: "logo" },
  ],
};

export type HomeProgrammingProject = {
  title: string;
  category: string;
  preview: string;
  description: string;
  visual: string;
  href: string;
};

export const homeProgrammingProjects: Localized<HomeProgrammingProject[]> = {
  fr: [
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
  ],
  en: [
    {
      title: "Responsive showcase site",
      category: "Web concept · HTML / CSS",
      preview: "SHOWCASE\nYOUR BUSINESS",
      description: "A responsive website concept to present a business or a service.",
      visual: "site",
      href: "/site-web",
    },
    {
      title: "Dashboard",
      category: "App concept · Next.js",
      preview: "TRACK\nYOUR ACTIVITY",
      description: "An interface concept to organize metrics and activity tracking.",
      visual: "dashboard",
      href: "/application",
    },
    {
      title: "Mobile app",
      category: "Mobile concept · React Native",
      preview: "AN EXPERIENCE\nIN YOUR POCKET",
      description: "A mobile concept with simple navigation and essential information.",
      visual: "mobile",
      href: "/application",
    },
    {
      title: "Services portal",
      category: "Web concept · PHP / Laravel",
      preview: "SERVICES\nONLINE",
      description: "A web portal concept to present services and their information.",
      visual: "portal",
      href: "/site-web",
    },
  ],
};

export type HomeTestimonial = {
  name: string;
  role: string;
  quote: string;
  details: string;
  rating: number;
  avatar: 1 | 2 | 3;
};

export const homeTestimonials: Localized<HomeTestimonial[]> = {
  fr: [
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
  ],
  en: [
    {
      name: "Élodie M.",
      role: "Fictional client",
      quote: "A clear and professional visual identity. The exchanges were smooth from start to finish.",
      details: "The result strengthened the consistency of my communication materials.",
      rating: 5,
      avatar: 1,
    },
    {
      name: "Patrick N.",
      role: "Fictional collaborator",
      quote: "The site is simple to use and the support made the setup very enjoyable.",
      details: "The steps were explained clearly and the result works well on mobile.",
      rating: 5,
      avatar: 2,
    },
    {
      name: "Sarah B.",
      role: "Fictional project manager",
      quote: "Good listening and particular attention to detail. The result matches the need well.",
      details: "The feedback was taken into account quickly and the adjustments stayed consistent.",
      rating: 4,
      avatar: 3,
    },
  ],
};
