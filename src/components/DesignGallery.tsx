"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import type { DesignProject } from "../lib/design-projects";
import DesignProjectArtwork from "./DesignProjectArtwork";
import ProjectFilters, { type ProjectSortOrder } from "./ProjectFilters";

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

const designSortOptions = [
  { value: "number", label: "Ordre d’ajout" },
  { value: "title", label: "Titre" },
  { value: "category", label: "Catégorie" },
];

export default function DesignGallery({ projects }: { projects: DesignProject[] }) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("");
  const [sort, setSort] = useState("number");
  const [order, setOrder] = useState<ProjectSortOrder>("asc");

  const categoryOptions = useMemo(
    () => Array.from(new Set(projects.map((project) => project.category).filter(Boolean))).map(String),
    [projects],
  );

  const visibleProjects = useMemo(() => {
    const needle = query.trim().toLowerCase();
    const filtered = projects.filter((project) => {
      const haystack = `${project.title} ${project.summary} ${project.description} ${project.category}`.toLowerCase();
      const matchesQuery = !needle || haystack.includes(needle);
      const matchesCategory = !category || String(project.category) === category;
      return matchesQuery && matchesCategory;
    });

    const sorted = [...filtered].sort((first, second) => {
      if (sort === "title") return first.title.localeCompare(second.title, "fr");
      if (sort === "category") {
        return (
          String(first.category).localeCompare(String(second.category), "fr") ||
          first.number.localeCompare(second.number)
        );
      }
      return first.number.localeCompare(second.number);
    });

    return order === "desc" ? sorted.reverse() : sorted;
  }, [projects, query, category, sort, order]);

  return (
    <section className="design-gallery" id="projets">
      <div className="container">
        {projects.length ? (
          <ProjectFilters
            category={category}
            categoryOptions={categoryOptions}
            onCategoryChange={setCategory}
            onOrderChange={setOrder}
            onQueryChange={setQuery}
            onSortChange={setSort}
            order={order}
            query={query}
            searchPlaceholder="Rechercher un flyer, un logo, une affiche…"
            sort={sort}
            sortOptions={designSortOptions}
          />
        ) : null}

        {visibleProjects.length ? (
          <div className="project-grid" aria-live="polite">
            {visibleProjects.map((project) => {
              const mainImage = project.images.find((image) => image.src);

              return (
                <Link
                  aria-label={`Voir le projet ${project.title}`}
                  className="project-card"
                  href={`/design/${project.slug}`}
                  key={project.id}
                >
                  <div className="project-card-media">
                    {mainImage ? (
                      <Image
                        alt={mainImage.alt || project.title}
                        fill
                        sizes="(max-width: 760px) 100vw, 33vw"
                        src={mainImage.src}
                      />
                    ) : (
                      <DesignProjectArtwork project={project} />
                    )}
                  </div>
                  <div className="project-card-copy">
                    <span className="project-category">{project.description || project.category}</span>
                    <h3>{project.title}</h3>
                    <span className="project-more">
                      Voir le projet <ArrowIcon />
                    </span>
                  </div>
                </Link>
              );
            })}
          </div>
        ) : (
          <p className="project-empty">
            {projects.length
              ? "Aucun projet ne correspond à ta recherche."
              : "Aucun projet à afficher pour le moment."}
          </p>
        )}
      </div>
    </section>
  );
}

