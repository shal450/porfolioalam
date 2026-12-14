"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import type { FormEvent, ReactNode } from "react";
import type { DesignProject, ProjectsData, Service, ShowcaseProject } from "../lib/design-projects";
import { makeProjectId, uniqueSlug } from "../lib/admin-projects";
import DesignProjectArtwork from "./DesignProjectArtwork";
import {
  DesignProjectEditor,
  ServiceEditor,
  ShowcaseProjectEditor,
  type DesignDraft,
  type ServiceDraft,
  type ShowcaseDraft,
} from "./AdminProjectEditors";

/* --------------------------- Modèles de contenu --------------------------- */

type SectionKey =
  | "overview"
  | "home"
  | "about"
  | "design"
  | "application"
  | "website"
  | "services"
  | "contact"
  | "testimonials";

type PageKey = "about" | "application" | "website";
type ShowcaseTarget = "application" | "website";
type CardGroup = "cards" | "extraCards";

type Hero = { title: string; role: string; intro: string };
type Card = { id: string; title: string; text: string };

type PageContent = {
  kicker: string;
  title: string;
  intro: string;
  sectionTitle: string;
  cards: Card[];
  technologies: string[];
  extraTitle: string;
  extraCards: Card[];
};

type Message = {
  id: string;
  name: string;
  email: string;
  subject: string;
  preview: string;
  date: string;
  read: boolean;
};

type Testimonial = { id: string; name: string; role: string; quote: string; rating: number };

type Store = {
  hero: Hero;
  pages: Record<PageKey, PageContent>;
  messages: Message[];
  testimonials: Testimonial[];
};

type Editor =
  | { kind: "hero" }
  | { kind: "page"; page: PageKey }
  | { kind: "card"; page: PageKey; group: CardGroup; card: Card | null }
  | { kind: "designProject"; item: DesignProject | null }
  | { kind: "showcase"; target: ShowcaseTarget; item: ShowcaseProject | null }
  | { kind: "service"; item: Service | null }
  | { kind: "testimonial"; item: Testimonial | null }
  | null;

const navItems: { id: SectionKey; label: string; hint: string; href?: string }[] = [
  { id: "overview", label: "Vue d’ensemble", hint: "Résumé de l’activité" },
  { id: "home", label: "Accueil", hint: "Section d’ouverture", href: "/" },
  { id: "about", label: "À propos", hint: "Parcours et repères", href: "/a-propos" },
  { id: "design", label: "Design", hint: "Projets graphiques", href: "/design" },
  { id: "application", label: "Application", hint: "Projets et compétences", href: "/application" },
  { id: "website", label: "Site web", hint: "Réalisations web", href: "/site-web" },
  { id: "services", label: "Mes services", hint: "Services et tarifs", href: "/a-propos#services" },
  { id: "contact", label: "Contact", hint: "Messages reçus", href: "/contact" },
  { id: "testimonials", label: "Témoignages", hint: "Avis affichés", href: "/#temoignages" },
];

const pageLabels: Record<PageKey, { label: string; href: string }> = {
  about: { label: "À propos", href: "/a-propos" },
  application: { label: "Application", href: "/application" },
  website: { label: "Site web", href: "/site-web" },
};

const showcaseLabels: Record<ShowcaseTarget, string> = {
  application: "Application",
  website: "Site web",
};

const showcaseCategories: Record<ShowcaseTarget, string[]> = {
  application: ["Application web", "Mobile", "Logiciel"],
  website: [],
};

/* ------------------------- Contenu initial (site réel) ------------------------- */

const seedStore: Store = {
  hero: {
    title: "ALAMA BALLONDONA SHALOM",
    role: "Ingénieur de travaux informatiques",
    intro:
      "Je conçois des solutions informatiques utiles, des interfaces soignées et des applications adaptées aux besoins des utilisateurs.",
  },
  pages: {
    about: {
      kicker: "Mon parcours",
      title: "Un parcours entre technologie, créativité et service.",
      intro:
        "Ingénieur de travaux informatiques en génie logiciel, je m’intéresse à la conception de solutions numériques utiles et à la façon dont la technologie peut répondre aux besoins réels.",
      sectionTitle: "Des expériences complémentaires.",
      cards: [
        {
          id: "ab1",
          title: "Formation",
          text: "Ingénieur de travaux en génie logiciel à l’IAI-Cameroun (2025–2026), après un DUT en informatique.",
        },
        {
          id: "ab2",
          title: "Création et web",
          text: "Expériences en création de sites web et de flyers, notamment chez PROREC SARL et autour de l’emploi des jeunes.",
        },
        {
          id: "ab3",
          title: "Expériences terrain",
          text: "Accueil et orientation des jeunes au MINEFOP, enseignement au Collège Intac Bependa et stage au Centre de Santé Baleng Grace.",
        },
      ],
      technologies: [],
      extraTitle: "Mes repères de travail",
      extraCards: [
        { id: "abx1", title: "Comprendre le besoin", text: "Partir du contexte et des attentes des personnes concernées." },
        { id: "abx2", title: "Clarifier l’information", text: "Organiser les contenus pour les rendre plus simples à parcourir." },
        { id: "abx3", title: "Continuer d’apprendre", text: "Faire évoluer mes compétences en génie logiciel et en création numérique." },
      ],
    },
    application: {
      kicker: "Compétences",
      title: "Du besoin métier à une expérience applicative.",
      intro:
        "Je développe mes compétences en génie logiciel et en création d’applications web et mobiles, de l’interface aux fonctionnalités.",
      sectionTitle: "Des bases en développement.",
      cards: [
        { id: "ap1", title: "Interfaces web", text: "JavaScript et Next.js pour construire des interfaces interactives et adaptables." },
        { id: "ap2", title: "Applications mobiles", text: "React Native pour explorer la création d’expériences mobiles." },
        { id: "ap3", title: "Logique applicative", text: "Node.js, Python, PHP et Laravel figurent dans les technologies de mon parcours." },
      ],
      technologies: ["JavaScript", "Next.js", "React Native", "Node.js", "Python", "PHP", "Laravel"],
      extraTitle: "Une démarche structurée",
      extraCards: [
        { id: "apx1", title: "Analyser", text: "Identifier le besoin et les fonctionnalités attendues." },
        { id: "apx2", title: "Concevoir", text: "Organiser les écrans et le parcours de l’utilisateur." },
        { id: "apx3", title: "Développer", text: "Assembler l’interface et la logique de l’application." },
      ],
    },
    website: {
      kicker: "Expériences web",
      title: "Des sites web accessibles sur tous les écrans.",
      intro:
        "Je travaille sur la structure, le style et les fonctionnalités des sites web avec HTML, CSS, PHP et Laravel.",
      sectionTitle: "Des projets ancrés dans des besoins réels.",
      cards: [
        {
          id: "wb1",
          title: "Sites web",
          text: "La création de sites web fait partie des expériences mentionnées dans mon parcours professionnel.",
        },
        {
          id: "wb2",
          title: "Communication numérique",
          text: "Création de flyers et de contenus pour des pages Facebook, TikTok et YouTube lors d’expériences en entreprise.",
        },
        {
          id: "wb3",
          title: "Expérience emploi jeunes",
          text: "Participation à la création d’un site web pour le bureau municipal de l’emploi des jeunes.",
        },
      ],
      technologies: ["HTML", "CSS", "PHP", "Laravel", "Responsive design"],
      extraTitle: "Les fondamentaux d’un site",
      extraCards: [
        { id: "wbx1", title: "Structure claire", text: "Des pages organisées pour faciliter la compréhension des contenus." },
        { id: "wbx2", title: "Interface adaptable", text: "Une présentation pensée pour les écrans mobiles et ordinateurs." },
        { id: "wbx3", title: "Fonctionnalités utiles", text: "Des interactions adaptées aux objectifs du site." },
      ],
    },
  },
  messages: [
    {
      id: "m1",
      name: "Élodie M.",
      email: "elodie.m@exemple.com",
      subject: "Demande de site vitrine",
      preview: "Bonjour, j’aimerais un site pour présenter mon activité et recevoir des demandes de devis.",
      date: "12 déc. 2026",
      read: false,
    },
    {
      id: "m2",
      name: "Patrick N.",
      email: "patrick.n@exemple.com",
      subject: "Collaboration application mobile",
      preview: "Nous préparons une application mobile et cherchons un profil pour l’interface.",
      date: "11 déc. 2026",
      read: false,
    },
    {
      id: "m3",
      name: "Sarah B.",
      email: "sarah.b@exemple.com",
      subject: "Identité visuelle",
      preview: "J’aurais besoin d’un logo et de supports cohérents pour ma marque.",
      date: "09 déc. 2026",
      read: true,
    },
    {
      id: "m4",
      name: "Yann T.",
      email: "yann.t@exemple.com",
      subject: "Question sur vos technologies",
      preview: "Travaillez-vous aussi avec Laravel pour des portails de services ?",
      date: "07 déc. 2026",
      read: true,
    },
    {
      id: "m5",
      name: "Aïcha K.",
      email: "aicha.k@exemple.com",
      subject: "Refonte de page d’accueil",
      preview: "Serait-il possible d’améliorer la page d’accueil de notre site existant ?",
      date: "05 déc. 2026",
      read: false,
    },
  ],
  testimonials: [
    {
      id: "t1",
      name: "Élodie M.",
      role: "Cliente fictive",
      quote: "Une identité visuelle claire et professionnelle. Les échanges ont été fluides du début à la fin.",
      rating: 5,
    },
    {
      id: "t2",
      name: "Patrick N.",
      role: "Collaborateur fictif",
      quote: "Le site est simple à utiliser et l’accompagnement a rendu la mise en place très agréable.",
      rating: 5,
    },
    {
      id: "t3",
      name: "Sarah B.",
      role: "Responsable de projet fictive",
      quote: "Une bonne écoute et une attention particulière aux détails. Le résultat correspond bien au besoin.",
      rating: 4,
    },
  ],
};

const weeklyActivity = [
  { label: "Lun.", value: 3 },
  { label: "Mar.", value: 5 },
  { label: "Mer.", value: 2 },
  { label: "Jeu.", value: 6 },
  { label: "Ven.", value: 4 },
  { label: "Sam.", value: 8 },
  { label: "Dim.", value: 1 },
];

const STORAGE_KEY = "portfolio-admin-store-v1";

function loadStore(): Store {
  if (typeof window === "undefined") return seedStore;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (raw) return { ...seedStore, ...(JSON.parse(raw) as Partial<Store>) };
  } catch {
    // Stockage local indisponible : le contenu de démonstration reste utilisé.
  }
  return seedStore;
}

function makeId(prefix: string) {
  return `${prefix}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`;
}

/* ------------------------------- Icônes ------------------------------- */

function ArrowIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" width="16" height="16">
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

function PlusIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" width="16" height="16">
      <path d="M12 5v14M5 12h14" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" />
    </svg>
  );
}

function Stars({ rating }: { rating: number }) {
  return (
    <span className="admin-stars" aria-label={`${rating} sur 5`}>
      {[1, 2, 3, 4, 5].map((value) => (
        <span key={value} className={value <= rating ? "is-on" : undefined} aria-hidden="true">
          ★
        </span>
      ))}
    </span>
  );
}

/* --------------------------- Fenêtre d’édition --------------------------- */

function Modal({
  title,
  subtitle,
  onClose,
  children,
}: {
  title: string;
  subtitle?: string;
  onClose: () => void;
  children: ReactNode;
}) {
  useEffect(() => {
    function handleKey(event: KeyboardEvent) {
      if (event.key === "Escape") onClose();
    }
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [onClose]);

  return (
    <div className="admin-overlay" role="presentation" onClick={onClose}>
      <div
        className="admin-dialog"
        role="dialog"
        aria-modal="true"
        aria-label={title}
        onClick={(event) => event.stopPropagation()}
      >
        <div className="admin-dialog-head">
          <div>
            <h3>{title}</h3>
            {subtitle ? <p>{subtitle}</p> : null}
          </div>
          <button className="admin-dialog-close" type="button" aria-label="Fermer" onClick={onClose}>
            ×
          </button>
        </div>
        {children}
      </div>
    </div>
  );
}

function Field({
  label,
  name,
  defaultValue,
  placeholder,
  type = "text",
  wide = false,
}: {
  label: string;
  name: string;
  defaultValue?: string;
  placeholder?: string;
  type?: string;
  wide?: boolean;
}) {
  return (
    <label className={wide ? "admin-field-wide" : undefined}>
      {label}
      <input name={name} type={type} defaultValue={defaultValue} placeholder={placeholder} />
    </label>
  );
}

function ProjectThumb({ project }: { project: DesignProject }) {
  const mainImage = project.images.find((image) => image.src);

  if (mainImage) {
    return (
      <div className="admin-project-thumb admin-project-photo">
        <Image alt={mainImage.alt || project.title} fill sizes="260px" src={mainImage.src} />
      </div>
    );
  }

  return <DesignProjectArtwork project={project} />;
}

/* ------------------------------- Tableau de bord ------------------------------- */

export default function AdminDashboard() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [granted, setGranted] = useState(false);
  const [busy, setBusy] = useState(false);
  const [section, setSection] = useState<SectionKey>("overview");
  const [store, setStore] = useState<Store>(loadStore);
  const [projects, setProjects] = useState<ProjectsData | null>(null);
  const [projectsError, setProjectsError] = useState("");
  const [editor, setEditor] = useState<Editor>(null);
  const [messageFilter, setMessageFilter] = useState<"all" | "unread">("all");
  const [designFilter, setDesignFilter] = useState("Tous");

  useEffect(() => {
    let active = true;
    fetch("/api/auth/session", { cache: "no-store" })
      .then((response) => response.json())
      .then((data: { email?: string | null; role?: string | null }) => {
        if (!active) return;
        if (!data.email) {
          router.replace("/connexion");
          return;
        }
        if (data.role !== "admin") {
          router.replace("/");
          return;
        }
        setEmail(data.email);
        setGranted(true);
      })
      .catch(() => {
        if (active) router.replace("/connexion");
      });
    return () => {
      active = false;
    };
  }, [router]);

  useEffect(() => {
    if (!granted) return;
    let active = true;
    fetch("/api/projects", { cache: "no-store" })
      .then((response) => response.json())
      .then((data: ProjectsData) => {
        if (active) setProjects(data);
      })
      .catch(() => {
        if (active) setProjectsError("Impossible de charger les projets depuis le serveur.");
      });
    return () => {
      active = false;
    };
  }, [granted]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(store));
    } catch {
      // Sauvegarde locale impossible : on continue sans bloquer l’interface.
    }
  }, [store]);

  const unreadCount = useMemo(
    () => store.messages.filter((message) => !message.read).length,
    [store.messages],
  );
  const visibleMessages =
    messageFilter === "unread" ? store.messages.filter((message) => !message.read) : store.messages;
  const maxActivity = Math.max(...weeklyActivity.map((day) => day.value));
  const technologyCount = useMemo(
    () => Object.values(store.pages).reduce((total, page) => total + page.technologies.length, 0),
    [store.pages],
  );
  const designCategories = useMemo(
    () => ["Tous", ...Array.from(new Set((projects?.design ?? []).map((item) => item.category).filter(Boolean)))],
    [projects],
  );
  const visibleDesign =
    designFilter === "Tous"
      ? projects?.design ?? []
      : (projects?.design ?? []).filter((item) => item.category === designFilter);

  async function handleLogout() {
    setBusy(true);
    try {
      await fetch("/api/auth/logout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: "{}",
      });
    } catch {
      // La redirection ci-dessous reste le comportement attendu.
    }
    router.replace("/connexion");
  }

  async function persistProjects(next: ProjectsData) {
    const previous = projects;
    setProjects(next);
    try {
      const response = await fetch("/api/projects", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(next),
      });
      const data = (await response.json().catch(() => null)) as
        | (ProjectsData & { message?: string })
        | null;
      if (!response.ok) {
        throw new Error(data?.message ?? "Enregistrement impossible sur le serveur.");
      }
      if (data) setProjects(data);
    } catch (error) {
      setProjects(previous);
      throw error;
    }
  }

  function updatePage(page: PageKey, patch: Partial<PageContent>) {
    setStore((current) => ({
      ...current,
      pages: { ...current.pages, [page]: { ...current.pages[page], ...patch } },
    }));
  }

  function removeCard(page: PageKey, group: CardGroup, id: string) {
    setStore((current) => ({
      ...current,
      pages: {
        ...current.pages,
        [page]: { ...current.pages[page], [group]: current.pages[page][group].filter((card) => card.id !== id) },
      },
    }));
  }

  function addTechnology(page: PageKey, value: string) {
    const technology = value.trim();
    if (!technology) return;
    setStore((current) => {
      const list = current.pages[page].technologies;
      if (list.includes(technology)) return current;
      return { ...current, pages: { ...current.pages, [page]: { ...current.pages[page], technologies: [...list, technology] } } };
    });
  }

  function removeTechnology(page: PageKey, value: string) {
    setStore((current) => ({
      ...current,
      pages: {
        ...current.pages,
        [page]: {
          ...current.pages[page],
          technologies: current.pages[page].technologies.filter((technology) => technology !== value),
        },
      },
    }));
  }

  function toggleMessageRead(id: string) {
    setStore((current) => ({
      ...current,
      messages: current.messages.map((message) => (message.id === id ? { ...message, read: !message.read } : message)),
    }));
  }

  function deleteMessage(id: string) {
    setStore((current) => ({ ...current, messages: current.messages.filter((message) => message.id !== id) }));
  }

  function deleteTestimonial(id: string) {
    setStore((current) => ({ ...current, testimonials: current.testimonials.filter((item) => item.id !== id) }));
  }

  async function saveDesignProject(draft: DesignDraft, editing: DesignProject | null) {
    if (!projects) return;
    const taken = projects.design.filter((item) => item.id !== editing?.id).map((item) => item.slug);
    const project: DesignProject = {
      id: editing?.id ?? makeProjectId("design"),
      number: editing?.number || String(projects.design.length + 1).padStart(2, "0"),
      slug: editing?.slug ?? uniqueSlug(draft.title, taken),
      title: draft.title,
      category: draft.category,
      description: draft.description,
      summary: draft.summary,
      preview: editing?.preview || draft.title.toUpperCase(),
      style: editing?.style ?? "flyer",
      images: draft.images,
    };

    const design = editing
      ? projects.design.map((item) => (item.id === project.id ? project : item))
      : [...projects.design, project];

    await persistProjects({ ...projects, design });
    setEditor(null);
  }

  async function removeDesignProject(id: string) {
    if (!projects) return;
    await persistProjects({ ...projects, design: projects.design.filter((item) => item.id !== id) });
  }

  async function saveShowcaseProject(
    target: ShowcaseTarget,
    draft: ShowcaseDraft,
    editing: ShowcaseProject | null,
  ) {
    if (!projects) return;
    const taken = projects[target].filter((item) => item.id !== editing?.id).map((item) => item.slug);
    const project: ShowcaseProject = {
      id: editing?.id ?? makeProjectId(target),
      slug: editing?.slug ?? uniqueSlug(draft.title, taken),
      title: draft.title,
      category: draft.category,
      description: draft.description,
      online: draft.online,
      link: draft.online ? draft.link : "",
      images: draft.images,
    };

    const list = editing
      ? projects[target].map((item) => (item.id === project.id ? project : item))
      : [...projects[target], project];

    const next: ProjectsData =
      target === "application"
        ? { ...projects, application: list }
        : { ...projects, website: list };

    await persistProjects(next);
    setEditor(null);
  }

  async function removeShowcaseProject(target: ShowcaseTarget, id: string) {
    if (!projects) return;
    const next: ProjectsData =
      target === "application"
        ? { ...projects, application: projects.application.filter((item) => item.id !== id) }
        : { ...projects, website: projects.website.filter((item) => item.id !== id) };
    await persistProjects(next);
  }

  async function saveService(draft: ServiceDraft, editing: Service | null) {
    if (!projects) return;
    const service: Service = {
      id: editing?.id ?? makeProjectId("service"),
      title: draft.title,
      price: draft.price,
      image: draft.image,
    };
    const services = editing
      ? projects.services.map((item) => (item.id === service.id ? service : item))
      : [...projects.services, service];
    await persistProjects({ ...projects, services });
    setEditor(null);
  }

  async function removeService(id: string) {
    if (!projects) return;
    await persistProjects({ ...projects, services: projects.services.filter((item) => item.id !== id) });
  }

  function handleEditorSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const current = editor;
    if (!current) return;
    const data = new FormData(event.currentTarget);
    const text = (key: string) => String(data.get(key) ?? "").trim();

    if (current.kind === "hero") {
      setStore((state) => ({
        ...state,
        hero: {
          title: text("title") || state.hero.title,
          role: text("role"),
          intro: text("intro"),
        },
      }));
    } else if (current.kind === "page") {
      updatePage(current.page, {
        kicker: text("kicker"),
        title: text("title") || store.pages[current.page].title,
        intro: text("intro"),
        sectionTitle: text("sectionTitle"),
        extraTitle: text("extraTitle"),
      });
    } else if (current.kind === "card") {
      const card: Card = {
        id: current.card?.id ?? makeId("card"),
        title: text("title") || "Nouvelle carte",
        text: text("text"),
      };
      setStore((state) => {
        const page = state.pages[current.page];
        const list = page[current.group];
        return {
          ...state,
          pages: {
            ...state.pages,
            [current.page]:
              current.group === "cards"
                ? { ...page, cards: current.card ? list.map((item) => (item.id === card.id ? card : item)) : [...list, card] }
                : {
                    ...page,
                    extraCards: current.card ? list.map((item) => (item.id === card.id ? card : item)) : [...list, card],
                  },
          },
        };
      });
    } else if (current.kind === "testimonial") {
      const item: Testimonial = {
        id: current.item?.id ?? makeId("t"),
        name: text("name") || "Client",
        role: text("role"),
        quote: text("quote"),
        rating: Number(data.get("rating") ?? 5) || 5,
      };
      setStore((state) => ({
        ...state,
        testimonials: current.item
          ? state.testimonials.map((entry) => (entry.id === item.id ? item : entry))
          : [...state.testimonials, item],
      }));
    }

    setEditor(null);
  }

  if (!granted) {
    return (
      <main className="admin-page">
        <div className="container admin-loading">
          <span className="admin-spinner" aria-hidden="true" />
          <p>Vérification de l’accès administrateur…</p>
        </div>
      </main>
    );
  }

  const activeNav = navItems.find((item) => item.id === section);
  const currentEditor = editor;

  return (
    <main className="admin-page">
      <div className="container">
        <header className="admin-head">
          <div>
            <p className="section-kicker">Espace administrateur</p>
            <h1>Tableau de bord</h1>
            <p className="admin-subtitle">Connecté en tant que {email}.</p>
          </div>
          <div className="admin-head-actions">
            <Link className="admin-btn" href="/">
              Voir le site
            </Link>
            <button className="admin-btn admin-btn-danger" type="button" disabled={busy} onClick={handleLogout}>
              {busy ? "Déconnexion…" : "Se déconnecter"}
            </button>
          </div>
        </header>

        <div className="admin-shell">
          <aside className="admin-sidebar">
            <nav className="admin-card admin-nav" aria-label="Pages du site">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  className={`admin-nav-item${section === item.id ? " is-active" : ""}`}
                  aria-current={section === item.id ? "true" : undefined}
                  onClick={() => setSection(item.id)}
                >
                  <span className="admin-nav-dot" aria-hidden="true" />
                  <span className="admin-nav-text">
                    <span className="admin-nav-label">{item.label}</span>
                    <span className="admin-nav-hint">{item.hint}</span>
                  </span>
                </button>
              ))}
            </nav>
            <div className="admin-card admin-sidebar-note">
              <strong>Mêmes pages que le site</strong>
              Les projets enregistrés sont publiés sur le site. Les autres contenus sont conservés dans ce navigateur.
            </div>
          </aside>

          <div className="admin-panel">
            {section !== "overview" && (
              <div className="admin-section-bar">
                <div>
                  <h2>{activeNav?.label}</h2>
                  <p>{activeNav?.hint}</p>
                </div>
                {activeNav?.href ? (
                  <Link className="admin-btn" href={activeNav.href} target="_blank" rel="noreferrer">
                    Voir la page <ArrowIcon />
                  </Link>
                ) : null}
              </div>
            )}

            {projectsError ? <p className="admin-alert">{projectsError}</p> : null}

            {section === "overview" && (
              <>
                <div className="admin-stats">
                  <article className="admin-card admin-stat">
                    <span className="admin-stat-label">Projets design</span>
                    <p className="admin-stat-value">{projects?.design.length ?? 0}</p>
                    <span className="admin-stat-hint">
                      <span className="admin-stat-accent">{Math.max(designCategories.length - 1, 0)} catégories</span>
                    </span>
                  </article>
                  <article className="admin-card admin-stat">
                    <span className="admin-stat-label">Applications</span>
                    <p className="admin-stat-value">{projects?.application.length ?? 0}</p>
                    <span className="admin-stat-hint">Page Application</span>
                  </article>
                  <article className="admin-card admin-stat">
                    <span className="admin-stat-label">Sites web</span>
                    <p className="admin-stat-value">{projects?.website.length ?? 0}</p>
                    <span className="admin-stat-hint">Page Site web</span>
                  </article>
                  <article className="admin-card admin-stat">
                    <span className="admin-stat-label">Messages</span>
                    <p className="admin-stat-value">{store.messages.length}</p>
                    <span className="admin-stat-hint">
                      <span className="admin-stat-accent">{unreadCount} non lus</span>
                    </span>
                  </article>
                </div>

                <div className="admin-grid-2">
                  <section className="admin-card admin-block">
                    <h3>Messages récents</h3>
                    <p>Les dernières demandes reçues via le formulaire de contact.</p>
                    <div className="admin-list">
                      {store.messages.slice(0, 3).map((message) => (
                        <div className="admin-row" key={message.id}>
                          <div className="admin-badges">
                            <span className={`admin-badge ${message.read ? "admin-badge-read" : "admin-badge-unread"}`}>
                              {message.read ? "Lu" : "Nouveau"}
                            </span>
                            <small>{message.date}</small>
                          </div>
                          <strong>{message.subject}</strong>
                          <small>
                            {message.name} · {message.email}
                          </small>
                        </div>
                      ))}
                    </div>
                  </section>

                  <section className="admin-card admin-block">
                    <h3>Activité de la semaine</h3>
                    <p>Volume de demandes par jour.</p>
                    <div className="admin-bars">
                      {weeklyActivity.map((day) => (
                        <div className="admin-bar-row" key={day.label}>
                          <span>{day.label}</span>
                          <span className="admin-bar-track">
                            <span
                              className="admin-bar-fill"
                              style={{ width: `${Math.round((day.value / maxActivity) * 100)}%` }}
                            />
                          </span>
                          <span className="admin-bar-value">{day.value}</span>
                        </div>
                      ))}
                    </div>
                  </section>
                </div>

                <section className="admin-card admin-block">
                  <h3>Répartition des projets de design</h3>
                  <p>Nombre de projets par catégorie.</p>
                  <div className="admin-bars">
                    {designCategories.slice(1).map((category) => {
                      const list = projects?.design ?? [];
                      const count = list.filter((item) => item.category === category).length;
                      const total = list.length || 1;
                      return (
                        <div className="admin-bar-row" key={category}>
                          <span>{category}</span>
                          <span className="admin-bar-track">
                            <span className="admin-bar-fill" style={{ width: `${Math.round((count / total) * 100)}%` }} />
                          </span>
                          <span className="admin-bar-value">{count}</span>
                        </div>
                      );
                    })}
                  </div>
                </section>
              </>
            )}

            {section === "home" && (
              <section className="admin-card admin-block">
                <div className="admin-panel-head">
                  <div>
                    <h3>Section d’ouverture</h3>
                    <p>Titre, rôle et texte d’introduction affichés en haut de l’accueil.</p>
                  </div>
                  <button className="admin-btn admin-btn-primary" type="button" onClick={() => setEditor({ kind: "hero" })}>
                    Modifier
                  </button>
                </div>
                <div className="admin-preview">
                  <strong>{store.hero.title}</strong>
                  <p className="admin-preview-role">{store.hero.role}</p>
                  <p>{store.hero.intro}</p>
                </div>
              </section>
            )}

            {section === "about" && (
              <PageSection
                page="about"
                content={store.pages.about}
                onEditInfo={() => setEditor({ kind: "page", page: "about" })}
                onEditCard={(group, card) => setEditor({ kind: "card", page: "about", group, card })}
                onAddCard={(group) => setEditor({ kind: "card", page: "about", group, card: null })}
                onRemoveCard={(group, id) => removeCard("about", group, id)}
                onAddTechnology={(value) => addTechnology("about", value)}
                onRemoveTechnology={(value) => removeTechnology("about", value)}
              />
            )}

            {(section === "application" || section === "website") && (
              <>
                <ShowcaseManager
                  target={section}
                  projects={projects ? projects[section] : null}
                  onAdd={() => setEditor({ kind: "showcase", target: section, item: null })}
                  onEdit={(item) => setEditor({ kind: "showcase", target: section, item })}
                  onRemove={(id) => void removeShowcaseProject(section, id)}
                />
                <PageSection
                  page={section}
                  content={store.pages[section]}
                  onEditInfo={() => setEditor({ kind: "page", page: section })}
                  onEditCard={(group, card) => setEditor({ kind: "card", page: section, group, card })}
                  onAddCard={(group) => setEditor({ kind: "card", page: section, group, card: null })}
                  onRemoveCard={(group, id) => removeCard(section, group, id)}
                  onAddTechnology={(value) => addTechnology(section, value)}
                  onRemoveTechnology={(value) => removeTechnology(section, value)}
                />
              </>
            )}

            {section === "design" && (
              <>
                <section className="admin-card admin-block">
                  <div className="admin-panel-head">
                    <div>
                      <h3>Projets de design</h3>
                      <p>
                        {projects?.design.length ?? 0} projets · {visibleDesign.length} affichés avec le filtre actuel.
                        Chaque projet comporte plusieurs images, un titre et une description.
                      </p>
                    </div>
                    <button
                      className="admin-btn admin-btn-primary"
                      type="button"
                      onClick={() => setEditor({ kind: "designProject", item: null })}
                    >
                      <PlusIcon /> Ajouter un projet
                    </button>
                  </div>
                  <div className="admin-filters" role="group" aria-label="Filtrer les projets de design">
                    {designCategories.map((category) => (
                      <button
                        key={category}
                        type="button"
                        className={`admin-filter${designFilter === category ? " is-active" : ""}`}
                        onClick={() => setDesignFilter(category)}
                      >
                        {category}
                      </button>
                    ))}
                  </div>
                </section>

                <section className="admin-card admin-block">
                  {visibleDesign.length ? (
                    <div className="admin-project-grid">
                      {visibleDesign.map((item) => (
                        <article className="admin-project-card" key={item.id}>
                          <ProjectThumb project={item} />
                          <div className="admin-project-body">
                            <div className="admin-badges">
                              <span className="admin-badge admin-badge-design">{item.category || "Sans catégorie"}</span>
                              <small>{item.description}</small>
                            </div>
                            <strong>{item.title}</strong>
                            <p>{item.summary}</p>
                            <small className="admin-project-count">
                              {item.images.filter((image) => image.src).length || item.images.length} image
                              {(item.images.filter((image) => image.src).length || item.images.length) > 1 ? "s" : ""}
                            </small>
                          </div>
                          <div className="admin-project-actions">
                            <button
                              className="admin-btn"
                              type="button"
                              onClick={() => setEditor({ kind: "designProject", item })}
                            >
                              Modifier
                            </button>
                            <button
                              className="admin-btn admin-btn-danger"
                              type="button"
                              onClick={() => void removeDesignProject(item.id)}
                            >
                              Supprimer
                            </button>
                          </div>
                        </article>
                      ))}
                    </div>
                  ) : (
                    <p className="admin-empty">Aucun projet pour ce filtre. Ajoutez-en un avec le bouton ci-dessus.</p>
                  )}
                </section>
              </>
            )}

            {section === "services" && (
              <section className="admin-card admin-block">
                <div className="admin-panel-head">
                  <div>
                    <h3>Mes services</h3>
                    <p>
                      {projects?.services.length ?? 0} service(s) affiché(s) sur la page À propos. Chaque service
                      comporte une image, un titre, un prix et redirige vers WhatsApp au clic.
                    </p>
                  </div>
                  <button
                    className="admin-btn admin-btn-primary"
                    type="button"
                    disabled={projects === null}
                    onClick={() => setEditor({ kind: "service", item: null })}
                  >
                    <PlusIcon /> Ajouter un service
                  </button>
                </div>

                {projects === null ? (
                  <p className="admin-empty">Chargement…</p>
                ) : projects.services.length ? (
                  <div className="admin-project-grid">
                    {projects.services.map((item) => (
                      <article className="admin-project-card" key={item.id}>
                        {item.image ? (
                          <div className="admin-project-thumb admin-project-photo">
                            <Image alt={item.title} fill sizes="260px" src={item.image} />
                          </div>
                        ) : (
                          <div className="admin-project-thumb admin-project-placeholder" aria-hidden="true">
                            <span>{item.title}</span>
                          </div>
                        )}
                        <div className="admin-project-body">
                          <div className="admin-badges">
                            <span className="admin-badge">{item.price || "Prix non défini"}</span>
                          </div>
                          <strong>{item.title}</strong>
                        </div>
                        <div className="admin-project-actions">
                          <button
                            className="admin-btn"
                            type="button"
                            onClick={() => setEditor({ kind: "service", item })}
                          >
                            Modifier
                          </button>
                          <button
                            className="admin-btn admin-btn-danger"
                            type="button"
                            onClick={() => void removeService(item.id)}
                          >
                            Supprimer
                          </button>
                        </div>
                      </article>
                    ))}
                  </div>
                ) : (
                  <p className="admin-empty">Aucun service pour le moment. Ajoutez-en un avec le bouton ci-dessus.</p>
                )}
              </section>
            )}

            {section === "contact" && (
              <section className="admin-card admin-block">
                <div className="admin-panel-head">
                  <div>
                    <h3>Messages de contact</h3>
                    <p>{unreadCount} message(s) en attente de lecture.</p>
                  </div>
                  <div className="admin-filters" role="group" aria-label="Filtrer les messages">
                    <button
                      type="button"
                      className={`admin-filter${messageFilter === "all" ? " is-active" : ""}`}
                      onClick={() => setMessageFilter("all")}
                    >
                      Tous
                    </button>
                    <button
                      type="button"
                      className={`admin-filter${messageFilter === "unread" ? " is-active" : ""}`}
                      onClick={() => setMessageFilter("unread")}
                    >
                      Non lus
                    </button>
                  </div>
                </div>

                {visibleMessages.length ? (
                  <div className="admin-list">
                    {visibleMessages.map((message) => (
                      <div className="admin-row admin-row-message" key={message.id}>
                        <div>
                          <div className="admin-badges">
                            <span className={`admin-badge ${message.read ? "admin-badge-read" : "admin-badge-unread"}`}>
                              {message.read ? "Lu" : "Nouveau"}
                            </span>
                            <small>{message.date}</small>
                          </div>
                          <strong>{message.subject}</strong>
                          <small>
                            {message.name} · {message.email}
                          </small>
                          <p>{message.preview}</p>
                        </div>
                        <div className="admin-row-actions">
                          <button className="admin-btn" type="button" onClick={() => toggleMessageRead(message.id)}>
                            {message.read ? "Marquer non lu" : "Marquer lu"}
                          </button>
                          <button
                            className="admin-btn admin-btn-danger"
                            type="button"
                            onClick={() => deleteMessage(message.id)}
                          >
                            Supprimer
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="admin-empty">Aucun message à afficher pour ce filtre.</p>
                )}
              </section>
            )}

            {section === "testimonials" && (
              <section className="admin-card admin-block">
                <div className="admin-panel-head">
                  <div>
                    <h3>Témoignages</h3>
                    <p>{store.testimonials.length} témoignages affichés sur la page d’accueil.</p>
                  </div>
                  <button
                    className="admin-btn admin-btn-primary"
                    type="button"
                    onClick={() => setEditor({ kind: "testimonial", item: null })}
                  >
                    <PlusIcon /> Ajouter un témoignage
                  </button>
                </div>
                {store.testimonials.length ? (
                  <div className="admin-list">
                    {store.testimonials.map((testimonial) => (
                      <div className="admin-row admin-row-message" key={testimonial.id}>
                        <div>
                          <strong>{testimonial.name}</strong>
                          <small>{testimonial.role}</small>
                          <blockquote className="admin-quote">{testimonial.quote}</blockquote>
                          <Stars rating={testimonial.rating} />
                        </div>
                        <div className="admin-row-actions">
                          <button
                            className="admin-btn"
                            type="button"
                            onClick={() => setEditor({ kind: "testimonial", item: testimonial })}
                          >
                            Modifier
                          </button>
                          <button
                            className="admin-btn admin-btn-danger"
                            type="button"
                            onClick={() => deleteTestimonial(testimonial.id)}
                          >
                            Supprimer
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="admin-empty">Aucun témoignage pour le moment.</p>
                )}
              </section>
            )}

            {section === "overview" && (
              <section className="admin-card admin-block">
                <h3>Témoignages et technologies</h3>
                <p>
                  {store.testimonials.length} témoignage(s) et {technologyCount} technologie(s) enregistrés.
                </p>
              </section>
            )}
          </div>
        </div>
      </div>

      {currentEditor ? (
        <Modal
          title={editorTitle(currentEditor)}
          subtitle={editorSubtitle(currentEditor)}
          onClose={() => setEditor(null)}
        >
          {currentEditor.kind === "designProject" ? (
            <DesignProjectEditor
              initial={
                currentEditor.item
                  ? {
                      title: currentEditor.item.title,
                      category: String(currentEditor.item.category),
                      description: currentEditor.item.description,
                      summary: currentEditor.item.summary,
                      images: currentEditor.item.images,
                    }
                  : undefined
              }
              onCancel={() => setEditor(null)}
              onSubmit={(draft) => saveDesignProject(draft, currentEditor.item)}
            />
          ) : currentEditor.kind === "showcase" ? (
            <ShowcaseProjectEditor
              categoryOptions={showcaseCategories[currentEditor.target]}
              initial={
                currentEditor.item
                  ? {
                      title: currentEditor.item.title,
                      category: currentEditor.item.category,
                      description: currentEditor.item.description,
                      online: currentEditor.item.online,
                      link: currentEditor.item.link,
                      images: currentEditor.item.images,
                    }
                  : undefined
              }
              onCancel={() => setEditor(null)}
              onSubmit={(draft) => saveShowcaseProject(currentEditor.target, draft, currentEditor.item)}
            />
          ) : currentEditor.kind === "service" ? (
            <ServiceEditor
              initial={
                currentEditor.item
                  ? {
                      title: currentEditor.item.title,
                      price: currentEditor.item.price,
                      image: currentEditor.item.image,
                    }
                  : undefined
              }
              onCancel={() => setEditor(null)}
              onSubmit={(draft) => saveService(draft, currentEditor.item)}
            />
          ) : (
            <form className="admin-editor-form" onSubmit={handleEditorSubmit}>
              <div className="admin-editor-grid">
                {currentEditor.kind === "hero" && (
                  <>
                    <Field label="Titre" name="title" defaultValue={store.hero.title} wide />
                    <Field label="Rôle" name="role" defaultValue={store.hero.role} wide />
                    <label className="admin-field-wide">
                      Introduction
                      <textarea name="intro" rows={3} defaultValue={store.hero.intro} />
                    </label>
                  </>
                )}

                {currentEditor.kind === "page" && (
                  <>
                    <Field label="Sur-titre" name="kicker" defaultValue={store.pages[currentEditor.page].kicker} />
                    <Field
                      label="Titre de section"
                      name="sectionTitle"
                      defaultValue={store.pages[currentEditor.page].sectionTitle}
                    />
                    <Field label="Titre principal" name="title" defaultValue={store.pages[currentEditor.page].title} wide />
                    <label className="admin-field-wide">
                      Introduction
                      <textarea name="intro" rows={3} defaultValue={store.pages[currentEditor.page].intro} />
                    </label>
                    <Field
                      label="Titre du second bloc"
                      name="extraTitle"
                      defaultValue={store.pages[currentEditor.page].extraTitle}
                      wide
                    />
                  </>
                )}

                {currentEditor.kind === "card" && (
                  <>
                    <Field label="Titre" name="title" defaultValue={currentEditor.card?.title} wide />
                    <label className="admin-field-wide">
                      Texte
                      <textarea name="text" rows={3} defaultValue={currentEditor.card?.text} />
                    </label>
                  </>
                )}

                {currentEditor.kind === "testimonial" && (
                  <>
                    <Field label="Nom" name="name" defaultValue={currentEditor.item?.name} />
                    <Field label="Rôle" name="role" defaultValue={currentEditor.item?.role} />
                    <label className="admin-field-wide">
                      Citation
                      <textarea name="quote" rows={3} defaultValue={currentEditor.item?.quote} />
                    </label>
                    <label>
                      Note
                      <select name="rating" defaultValue={String(currentEditor.item?.rating ?? 5)}>
                        {[5, 4, 3, 2, 1].map((value) => (
                          <option key={value} value={value}>
                            {value} / 5
                          </option>
                        ))}
                      </select>
                    </label>
                  </>
                )}
              </div>

              <div className="admin-editor-actions">
                <button className="admin-btn" type="button" onClick={() => setEditor(null)}>
                  Annuler
                </button>
                <button className="admin-btn admin-btn-primary" type="submit">
                  Enregistrer
                </button>
              </div>
            </form>
          )}
        </Modal>
      ) : null}
    </main>
  );
}

/* --------------------------- Gestion des projets Application / Site web --------------------------- */

function ShowcaseManager({
  target,
  projects,
  onAdd,
  onEdit,
  onRemove,
}: {
  target: ShowcaseTarget;
  projects: ShowcaseProject[] | null;
  onAdd: () => void;
  onEdit: (item: ShowcaseProject) => void;
  onRemove: (id: string) => void;
}) {
  const list = projects ?? [];

  return (
    <section className="admin-card admin-block">
      <div className="admin-panel-head">
        <div>
          <h3>Projets « {showcaseLabels[target]} »</h3>
          <p>
            {projects === null
              ? "Chargement des projets…"
              : `${list.length} projet(s). En ligne : une image, une description et un lien. Hors ligne : plusieurs images visibles au clic.`}
          </p>
        </div>
        <button className="admin-btn admin-btn-primary" type="button" disabled={projects === null} onClick={onAdd}>
          <PlusIcon /> Ajouter un projet
        </button>
      </div>

      {projects === null ? (
        <p className="admin-empty">Chargement…</p>
      ) : list.length ? (
        <div className="admin-project-grid">
          {list.map((item) => {
            const mainImage = item.images.find((image) => image.src);

            return (
              <article className="admin-project-card" key={item.id}>
                {mainImage ? (
                  <div className="admin-project-thumb admin-project-photo">
                    <Image alt={mainImage.alt || item.title} fill sizes="260px" src={mainImage.src} />
                  </div>
                ) : (
                  <div className="admin-project-thumb admin-project-placeholder" aria-hidden="true">
                    <span>{item.title}</span>
                  </div>
                )}
                <div className="admin-project-body">
                  <div className="admin-badges">
                    <span className={`admin-badge ${item.online ? "admin-badge-published" : "admin-badge-draft"}`}>
                      {item.online ? "En ligne" : "Hors ligne"}
                    </span>
                    {item.category ? <span className="admin-badge">{item.category}</span> : null}
                    <small>
                      {item.images.filter((image) => image.src).length} image
                      {item.images.filter((image) => image.src).length > 1 ? "s" : ""}
                    </small>
                  </div>
                  <strong>{item.title}</strong>
                  <p>{item.description}</p>
                  {item.online && item.link ? (
                    <a className="admin-project-link" href={item.link} target="_blank" rel="noreferrer">
                      {item.link}
                    </a>
                  ) : null}
                </div>
                <div className="admin-project-actions">
                  <button className="admin-btn" type="button" onClick={() => onEdit(item)}>
                    Modifier
                  </button>
                  <button
                    className="admin-btn admin-btn-danger"
                    type="button"
                    onClick={() => onRemove(item.id)}
                  >
                    Supprimer
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      ) : (
        <p className="admin-empty">Aucun projet pour le moment. Ajoutez-en un avec le bouton ci-dessus.</p>
      )}
    </section>
  );
}

/* --------------------------- Section de page éditable --------------------------- */

function PageSection({
  page,
  content,
  onEditInfo,
  onEditCard,
  onAddCard,
  onRemoveCard,
  onAddTechnology,
  onRemoveTechnology,
}: {
  page: PageKey;
  content: PageContent;
  onEditInfo: () => void;
  onEditCard: (group: CardGroup, card: Card) => void;
  onAddCard: (group: CardGroup) => void;
  onRemoveCard: (group: CardGroup, id: string) => void;
  onAddTechnology: (value: string) => void;
  onRemoveTechnology: (value: string) => void;
}) {
  function handleTechnology(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    onAddTechnology(String(data.get("technology") ?? ""));
    form.reset();
  }

  return (
    <>
      <section className="admin-card admin-block">
        <div className="admin-panel-head">
          <div>
            <h3>Informations de la page</h3>
            <p>Titre et introduction affichés sur la page publique.</p>
          </div>
          <button className="admin-btn admin-btn-primary" type="button" onClick={onEditInfo}>
            Modifier
          </button>
        </div>
        <div className="admin-preview">
          <small className="admin-preview-kicker">{content.kicker}</small>
          <strong>{content.title}</strong>
          <p>{content.intro}</p>
        </div>
      </section>

      <CareerCardGroup
        title="Cartes principales"
        description={`${content.cards.length} carte(s) affichée(s) sur « ${pageLabels[page].label} ».`}
        cards={content.cards}
        onEdit={(card) => onEditCard("cards", card)}
        onAdd={() => onAddCard("cards")}
        onRemove={(id) => onRemoveCard("cards", id)}
      />

      <section className="admin-card admin-block">
        <div className="admin-panel-head">
          <div>
            <h3>Technologies et outils</h3>
            <p>{content.technologies.length} élément(s) affiché(s) sous les cartes.</p>
          </div>
        </div>
        <div className="admin-tags">
          {content.technologies.map((technology) => (
            <span className="admin-tag" key={technology}>
              {technology}
              <button
                type="button"
                aria-label={`Retirer ${technology}`}
                onClick={() => onRemoveTechnology(technology)}
              >
                ×
              </button>
            </span>
          ))}
          <form className="admin-tag-form" onSubmit={handleTechnology}>
            <input name="technology" placeholder="Ajouter une technologie" aria-label="Nouvelle technologie" />
            <button className="admin-btn" type="submit">
              <PlusIcon /> Ajouter
            </button>
          </form>
        </div>
      </section>

      {content.extraCards.length > 0 || content.extraTitle ? (
        <CareerCardGroup
          title={content.extraTitle || "Cartes complémentaires"}
          description={`${content.extraCards.length} carte(s) dans le second bloc.`}
          cards={content.extraCards}
          onEdit={(card) => onEditCard("extraCards", card)}
          onAdd={() => onAddCard("extraCards")}
          onRemove={(id) => onRemoveCard("extraCards", id)}
        />
      ) : null}
    </>
  );
}

function CareerCardGroup({
  title,
  description,
  cards,
  onEdit,
  onAdd,
  onRemove,
}: {
  title: string;
  description: string;
  cards: Card[];
  onEdit: (card: Card) => void;
  onAdd: () => void;
  onRemove: (id: string) => void;
}) {
  return (
    <section className="admin-card admin-block">
      <div className="admin-panel-head">
        <div>
          <h3>{title}</h3>
          <p>{description}</p>
        </div>
        <button className="admin-btn admin-btn-primary" type="button" onClick={onAdd}>
          <PlusIcon /> Ajouter
        </button>
      </div>
      {cards.length ? (
        <div className="admin-list">
          {cards.map((card) => (
            <div className="admin-row admin-row-message" key={card.id}>
              <div>
                <strong>{card.title}</strong>
                <p>{card.text}</p>
              </div>
              <div className="admin-row-actions">
                <button className="admin-btn" type="button" onClick={() => onEdit(card)}>
                  Modifier
                </button>
                <button className="admin-btn admin-btn-danger" type="button" onClick={() => onRemove(card.id)}>
                  Supprimer
                </button>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <p className="admin-empty">Aucune carte pour ce bloc.</p>
      )}
    </section>
  );
}

function editorTitle(editor: NonNullable<Editor>) {
  switch (editor.kind) {
    case "hero":
      return "Modifier la section d’ouverture";
    case "page":
      return `Modifier la page « ${pageLabels[editor.page].label} »`;
    case "card":
      return editor.card ? "Modifier la carte" : "Ajouter une carte";
    case "designProject":
      return editor.item ? `Modifier « ${editor.item.title} »` : "Ajouter un projet de design";
    case "showcase":
      return editor.item
        ? `Modifier « ${editor.item.title} »`
        : `Ajouter un projet « ${showcaseLabels[editor.target]} »`;
    case "service":
      return editor.item ? "Modifier le service" : "Ajouter un service";
    case "testimonial":
      return editor.item ? "Modifier le témoignage" : "Ajouter un témoignage";
    default:
      return "Modifier";
  }
}

function editorSubtitle(editor: NonNullable<Editor>) {
  switch (editor.kind) {
    case "hero":
      return "Ces informations apparaissent en haut de la page d’accueil.";
    case "designProject":
      return "Titre, catégorie, description et images du projet.";
    case "showcase":
      return "Statut en ligne ou hors ligne, lien, description et images.";
    case "service":
      return "Titre, prix et image du service affiché sur la page À propos.";
    case "card":
      return "Titre et texte de la carte.";
    case "testimonial":
      return "Auteur, rôle, citation et note.";
    default:
      return "Modifiez les informations puis enregistrez.";
  }
}
