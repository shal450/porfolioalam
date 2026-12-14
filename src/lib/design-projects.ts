export const designProjectFilters = [
  "Tous",
  "Flyers",
  "Logo",
  "Affiches",
  "Agrandissement photo",
] as const;

export type DesignProjectFilter = (typeof designProjectFilters)[number];
export type DesignProjectCategory = Exclude<DesignProjectFilter, "Tous">;
export type DesignProjectStyle =
  | "flyer"
  | "identity"
  | "poster"
  | "photo"
  | "brochure"
  | "logo";

/**
 * Image d'un projet. `src` reste vide tant qu'aucune image n'a été téléversée :
 * un visuel de remplacement est alors affiché.
 */
export type ProjectImage = {
  src: string;
  alt: string;
  variant?: "main" | "detail" | "alternate";
};

export type DesignProject = {
  id: string;
  number: string;
  slug: string;
  title: string;
  category: DesignProjectCategory | string;
  description: string;
  summary: string;
  preview: string;
  style: DesignProjectStyle | string;
  images: ProjectImage[];
};

/**
 * Projet « Application » ou « Site web ».
 * - `online` : une image + description + lien (bouton « Voir » qui redirige) ;
 * - hors ligne : plusieurs images + description ; le bouton « Voir » ouvre la galerie.
 */
export type ShowcaseProject = {
  id: string;
  slug: string;
  title: string;
  category: string;
  description: string;
  online: boolean;
  link: string;
  images: ProjectImage[];
};

/**
 * Service proposé sur la page « À propos ».
 * Un service possède une image, un prix et un titre ; un clic redirige vers WhatsApp.
 */
export type Service = {
  id: string;
  title: string;
  price: string;
  image: string;
};

export type ProjectsData = {
  design: DesignProject[];
  application: ShowcaseProject[];
  website: ShowcaseProject[];
  services: Service[];
};

export const designProjects: DesignProject[] = [
  {
    id: "flyer-creatif",
    number: "01",
    slug: "flyer-creatif",
    title: "Flyer créatif",
    category: "Flyers",
    description: "Design graphique",
    summary:
      "Un aperçu de flyer qui met en avant un message grâce à une hiérarchie visuelle claire.",
    preview: "FLYER\nCRÉATIF",
    style: "flyer",
    images: [
      { src: "", alt: "Aperçu principal du flyer créatif", variant: "main" },
      { src: "", alt: "Détail du flyer créatif", variant: "detail" },
      { src: "", alt: "Autre aperçu du flyer créatif", variant: "alternate" },
    ],
  },
  {
    id: "identite-visuelle",
    number: "02",
    slug: "identite-visuelle",
    title: "Identité visuelle",
    category: "Logo",
    description: "Branding",
    summary:
      "Une piste de marque qui associe formes et couleurs pour rendre une activité reconnaissable.",
    preview: "IDÉE\nDE MARQUE",
    style: "identity",
    images: [
      { src: "", alt: "Aperçu principal de l’identité visuelle", variant: "main" },
      { src: "", alt: "Détail de l’identité visuelle", variant: "detail" },
      { src: "", alt: "Autre aperçu de l’identité visuelle", variant: "alternate" },
    ],
  },
  {
    id: "affiche-evenementielle",
    number: "03",
    slug: "affiche-evenementielle",
    title: "Affiche événementielle",
    category: "Affiches",
    description: "Communication",
    summary:
      "Un aperçu d’affiche conçu pour faire ressortir le nom d’un événement et ses informations clés.",
    preview: "AFFICHE\nÉVÉNEMENT",
    style: "poster",
    images: [
      { src: "", alt: "Aperçu principal de l’affiche événementielle", variant: "main" },
      { src: "", alt: "Détail de l’affiche événementielle", variant: "detail" },
      { src: "", alt: "Autre aperçu de l’affiche événementielle", variant: "alternate" },
    ],
  },
  {
    id: "agrandissement-photo",
    number: "04",
    slug: "agrandissement-photo",
    title: "Agrandissement photo",
    category: "Agrandissement photo",
    description: "Retouche photo",
    summary: "Un aperçu de mise en valeur d’une image dans un format agrandi.",
    preview: "VOTRE PHOTO\nEN GRAND",
    style: "photo",
    images: [
      { src: "", alt: "Aperçu principal de l’agrandissement photo", variant: "main" },
      { src: "", alt: "Détail de l’agrandissement photo", variant: "detail" },
      { src: "", alt: "Autre aperçu de l’agrandissement photo", variant: "alternate" },
    ],
  },
  {
    id: "depliant-publicitaire",
    number: "05",
    slug: "depliant-publicitaire",
    title: "Dépliant publicitaire",
    category: "Flyers",
    description: "Mise en page",
    summary:
      "Un aperçu de support imprimé qui organise plusieurs informations dans une mise en page claire.",
    preview: "DÉPLIANT\nCRÉATIF",
    style: "brochure",
    images: [
      { src: "", alt: "Aperçu principal du dépliant publicitaire", variant: "main" },
      { src: "", alt: "Détail du dépliant publicitaire", variant: "detail" },
      { src: "", alt: "Autre aperçu du dépliant publicitaire", variant: "alternate" },
    ],
  },
  {
    id: "logo-vectoriel",
    number: "06",
    slug: "logo-vectoriel",
    title: "Logo vectoriel",
    category: "Logo",
    description: "Illustration",
    summary:
      "Un aperçu de logo aux formes simples, pensé pour rester identifiable sur différents supports.",
    preview: "LOGO\nVECTORIEL",
    style: "logo",
    images: [
      { src: "", alt: "Aperçu principal du logo vectoriel", variant: "main" },
      { src: "", alt: "Détail du logo vectoriel", variant: "detail" },
      { src: "", alt: "Autre aperçu du logo vectoriel", variant: "alternate" },
    ],
  },
];

export const serviceItems: Service[] = [
  {
    id: "service-logo",
    title: "Création de logo et d’identité visuelle",
    price: "25 000 FCFA",
    image:
      "https://coresg-normal.trae.ai/api/ide/v1/text_to_image?prompt=Service%20card%20visual%3A%20minimalist%20logo%20and%20brand%20identity%20design%20mockup%20on%20a%20clean%20desk%20with%20sketchbook%20color%20swatches%20soft%20natural%20light%20professional%20flat%20lay%20photography&image_size=landscape_4_3",
  },
  {
    id: "service-flyer",
    title: "Flyer, affiche et support publicitaire",
    price: "15 000 FCFA",
    image:
      "https://coresg-normal.trae.ai/api/ide/v1/text_to_image?prompt=Service%20card%20visual%3A%20colorful%20promotional%20flyer%20and%20poster%20print%20mockup%20on%20a%20modern%20desk%20bright%20studio%20lighting%20professional%20product%20photography&image_size=landscape_4_3",
  },
  {
    id: "service-site-web",
    title: "Création de site web",
    price: "100 000 FCFA",
    image:
      "https://coresg-normal.trae.ai/api/ide/v1/text_to_image?prompt=Service%20card%20visual%3A%20modern%20responsive%20website%20design%20on%20a%20laptop%20screen%20in%20a%20minimal%20workspace%20with%20a%20plant%20professional%20photography%20natural%20light&image_size=landscape_4_3",
  },
];

export const defaultProjects: ProjectsData = {
  design: designProjects,
  application: [],
  website: [],
  services: serviceItems,
};
