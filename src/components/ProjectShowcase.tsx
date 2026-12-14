"use client";

import Image from "next/image";
import { useEffect, useMemo, useState } from "react";
import type { ShowcaseProject } from "../lib/design-projects";
import ProjectFilters, { type ProjectSortOrder } from "./ProjectFilters";

function ExternalIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" width="15" height="15">
      <path
        d="M14 4h6v6M20 4l-8 8M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function ImagesIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" width="15" height="15">
      <path
        d="M4 5h16v14H4zM4 15l4-4 3 3 3-4 6 6"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

const showcaseSortOptions = [
  { value: "added", label: "Ordre d’ajout" },
  { value: "title", label: "Titre" },
  { value: "category", label: "Catégorie" },
];

export default function ProjectShowcase({
  projects,
  showFilters = false,
}: {
  projects: ShowcaseProject[];
  showFilters?: boolean;
}) {
  const [activeProject, setActiveProject] = useState<ShowcaseProject | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("");
  const [sort, setSort] = useState("added");
  const [order, setOrder] = useState<ProjectSortOrder>("asc");

  useEffect(() => {
    if (!activeProject) return;
    function handleKey(event: KeyboardEvent) {
      if (event.key === "Escape") setActiveProject(null);
    }
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [activeProject]);

  const categoryOptions = useMemo(
    () => Array.from(new Set(projects.map((project) => project.category).filter(Boolean))),
    [projects],
  );

  const visibleProjects = useMemo(() => {
    const needle = query.trim().toLowerCase();
    const filtered = projects.filter((project) => {
      const haystack = `${project.title} ${project.description} ${project.category}`.toLowerCase();
      const matchesQuery = !needle || haystack.includes(needle);
      const matchesCategory = !category || project.category === category;
      return matchesQuery && matchesCategory;
    });

    const sorted = [...filtered].sort((first, second) => {
      if (sort === "title") return first.title.localeCompare(second.title, "fr");
      if (sort === "category") return first.category.localeCompare(second.category, "fr");
      return 0;
    });

    return order === "desc" ? sorted.reverse() : sorted;
  }, [projects, query, category, sort, order]);

  function openGallery(project: ShowcaseProject) {
    setActiveIndex(0);
    setActiveProject(project);
  }

  const galleryImages = activeProject?.images.filter((image) => image.src) ?? [];

  return (
    <section className="showcase" id="realisations">
      <div className="container">
        {showFilters ? (
          <ProjectFilters
            category={category}
            categoryOptions={categoryOptions}
            onCategoryChange={setCategory}
            onOrderChange={setOrder}
            onQueryChange={setQuery}
            onSortChange={setSort}
            order={order}
            query={query}
            searchPlaceholder="Rechercher une application…"
            sort={sort}
            sortOptions={showcaseSortOptions}
          />
        ) : null}

        {visibleProjects.length ? (
          <div className="showcase-grid">
            {visibleProjects.map((project) => {
              const mainImage = project.images.find((image) => image.src);

              return (
                <article className="showcase-card" key={project.id}>
                  <div className="showcase-media">
                    {mainImage ? (
                      <Image
                        alt={mainImage.alt || project.title}
                        fill
                        sizes="(max-width: 760px) 100vw, 33vw"
                        src={mainImage.src}
                      />
                    ) : (
                      <div className="showcase-placeholder" aria-hidden="true">
                        <span>{project.title}</span>
                      </div>
                    )}
                    <span
                      className={`showcase-status${project.online ? " is-online" : ""}`}
                    >
                      {project.online ? "En ligne" : "Hors ligne"}
                    </span>
                  </div>

                  <div className="showcase-body">
                    <h3>{project.title}</h3>
                    <p>{project.description}</p>
                    {project.online ? (
                      project.link ? (
                        <a
                          className="showcase-action"
                          href={project.link}
                          target="_blank"
                          rel="noreferrer"
                        >
                          Voir <ExternalIcon />
                        </a>
                      ) : (
                        <span className="showcase-action is-disabled">Lien à venir</span>
                      )
                    ) : (
                      <button
                        className="showcase-action"
                        type="button"
                        onClick={() => openGallery(project)}
                      >
                        Voir <ImagesIcon />
                      </button>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        ) : (
          <p className="showcase-empty">
            {projects.length
              ? "Aucun projet ne correspond à ta recherche."
              : "Les projets seront publiés prochainement. Revenez bientôt pour les découvrir."}
          </p>
        )}
      </div>

      {activeProject ? (
        <div
          className="admin-overlay"
          role="presentation"
          onClick={() => setActiveProject(null)}
        >
          <div
            className="showcase-modal"
            role="dialog"
            aria-modal="true"
            aria-label={activeProject.title}
            onClick={(event) => event.stopPropagation()}
          >
            <div className="admin-dialog-head">
              <div>
                <h3>{activeProject.title}</h3>
                <p>{activeProject.description}</p>
              </div>
              <button
                className="admin-dialog-close"
                type="button"
                aria-label="Fermer"
                onClick={() => setActiveProject(null)}
              >
                ×
              </button>
            </div>

            {galleryImages.length ? (
              <div className="showcase-modal-body">
                <div className="showcase-modal-main">
                  <Image
                    alt={galleryImages[activeIndex]?.alt || activeProject.title}
                    fill
                    sizes="(max-width: 760px) 100vw, 60vw"
                    src={galleryImages[activeIndex].src}
                  />
                  {galleryImages.length > 1 && (
                    <>
                      <button
                        aria-label="Image précédente"
                        className="project-gallery-arrow project-gallery-arrow-previous"
                        type="button"
                        onClick={() =>
                          setActiveIndex(
                            (current) => (current - 1 + galleryImages.length) % galleryImages.length,
                          )
                        }
                      >
                        ‹
                      </button>
                      <button
                        aria-label="Image suivante"
                        className="project-gallery-arrow project-gallery-arrow-next"
                        type="button"
                        onClick={() => setActiveIndex((current) => (current + 1) % galleryImages.length)}
                      >
                        ›
                      </button>
                    </>
                  )}
                </div>

                {galleryImages.length > 1 && (
                  <div className="project-gallery-thumbnails">
                    {galleryImages.map((image, index) => (
                      <button
                        aria-label={`Afficher l’image ${index + 1}`}
                        aria-pressed={activeIndex === index}
                        className={`project-gallery-thumbnail${activeIndex === index ? " is-active" : ""}`}
                        key={`${image.src}-${index}`}
                        type="button"
                        onClick={() => setActiveIndex(index)}
                      >
                        <Image alt={image.alt} fill sizes="96px" src={image.src} />
                      </button>
                    ))}
                  </div>
                )}
              </div>
            ) : (
              <p className="showcase-empty">Aucune image n’a encore été ajoutée à ce projet.</p>
            )}
          </div>
        </div>
      ) : null}
    </section>
  );
}
