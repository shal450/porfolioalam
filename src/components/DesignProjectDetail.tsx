"use client";

import Image from "next/image";
import Link from "next/link";
import type { DesignProject } from "../lib/design-projects";
import { projectMessages } from "../lib/messages/projects";
import { useT } from "../lib/i18n";
import DesignProjectGallery from "./DesignProjectGallery";
import DesignProjectArtwork from "./DesignProjectArtwork";

export default function DesignProjectDetail({
  project,
  otherProjects,
}: {
  project: DesignProject;
  otherProjects: DesignProject[];
}) {
  const t = useT(projectMessages);
  const hasImages = project.images.some((image) => image.src);
  const imageCount = project.images.filter((image) => image.src).length || project.images.length;

  return (
    <main className="design-project-page">
      <section className="project-detail-hero">
        <div className="container">
          <Link className="project-back-link" href="/design#projets">
            {t("projects.allProjects")}
          </Link>
          <div className="project-detail-layout">
            <DesignProjectGallery key={project.slug} project={project} />
            <div className="project-detail-info">
              <p className="project-detail-category">
                {project.category}
                {hasImages ? "" : ` · ${t("projects.temporaryPreview")}`}
              </p>
              <h1>{project.title}</h1>
              <p className="project-detail-summary">{project.summary}</p>
              <div className="project-detail-meta">
                <div>
                  <span>{t("projects.typeOfWork")}</span>
                  <strong>{project.description}</strong>
                </div>
                <div>
                  <span>{t("projects.projectImages")}</span>
                  <strong>
                    {t(
                      imageCount > 1 ? "projects.imageCountPlural" : "projects.imageCount",
                      { count: imageCount },
                    )}
                  </strong>
                </div>
              </div>
              <div className="project-detail-description">
                <h2>{t("projects.aboutProject")}</h2>
                <p>{project.summary}</p>
                {!hasImages && (
                  <p className="project-detail-notice">
                    {t("projects.notice")}
                  </p>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {otherProjects.length > 0 && (
        <section className="project-related">
          <div className="container">
            <div className="section-heading">
              <p className="section-kicker">{t("projects.discoverMore")}</p>
              <h2>
                {t("projects.otherDesignLine1")} <span>{t("projects.otherDesignLine2")}</span>
              </h2>
            </div>
            <div className="project-grid">
              {otherProjects.map((otherProject) => {
                const mainImage = otherProject.images.find((image) => image.src);

                return (
                  <Link
                    className="project-card"
                    href={`/design/${otherProject.slug}`}
                    key={otherProject.id}
                    aria-label={t("projects.viewProjectAria", { title: otherProject.title })}
                  >
                    <div className="project-card-media">
                      {mainImage ? (
                        <Image
                          alt={mainImage.alt || otherProject.title}
                          fill
                          sizes="(max-width: 760px) 100vw, 33vw"
                          src={mainImage.src}
                        />
                      ) : (
                        <DesignProjectArtwork project={otherProject} />
                      )}
                    </div>
                    <div className="project-card-copy">
                      <span className="project-category">
                        {otherProject.description || otherProject.category}
                      </span>
                      <h3>{otherProject.title}</h3>
                      <span className="project-more">{t("projects.viewProject")}</span>
                    </div>
                  </Link>
                );
              })}
            </div>
          </div>
        </section>
      )}
    </main>
  );
}
