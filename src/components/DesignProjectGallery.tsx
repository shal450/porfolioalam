"use client";

import Image from "next/image";
import { useState } from "react";
import type { DesignProject, ProjectImage } from "../lib/design-projects";
import { projectMessages } from "../lib/messages/projects";
import { useT } from "../lib/i18n";
import DesignProjectArtwork from "./DesignProjectArtwork";

function ArrowIcon({ direction }: { direction: "previous" | "next" }) {
  const isPrevious = direction === "previous";

  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" width="22" height="22">
      <path
        d={isPrevious ? "m15 18-6-6 6-6" : "m9 18 6-6-6-6"}
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function GalleryImage({
  image,
  project,
  detail = false,
}: {
  image: ProjectImage;
  project: DesignProject;
  detail?: boolean;
}) {
  const t = useT(projectMessages);

  if (image.src) {
    return (
      <Image
        alt={image.alt}
        className="project-gallery-image"
        fill
        sizes={detail ? "(max-width: 760px) 100vw, 55vw" : "96px"}
        src={image.src}
      />
    );
  }

  return (
    <div
      className={`project-gallery-placeholder project-gallery-placeholder-${image.variant ?? "main"}`}
      aria-hidden="true"
    >
      <DesignProjectArtwork project={project} detail={detail} />
      {detail && <span className="project-gallery-placeholder-label">{t("projects.temporaryArtwork")}</span>}
    </div>
  );
}

export default function DesignProjectGallery({ project }: { project: DesignProject }) {
  const t = useT(projectMessages);
  const images = project.images.length
    ? project.images
    : [{ src: "", alt: project.title, variant: "main" as const }];
  const [activeIndex, setActiveIndex] = useState(0);
  const safeIndex = Math.min(activeIndex, images.length - 1);
  const activeImage = images[safeIndex];

  function showImage(offset: number) {
    setActiveIndex((currentIndex) => (currentIndex + offset + images.length) % images.length);
  }

  return (
    <div className="project-gallery">
      <div className="project-gallery-main">
        <GalleryImage image={activeImage} project={project} detail />
        {images.length > 1 && (
          <>
            <button
              aria-label={t("projects.prevImage")}
              className="project-gallery-arrow project-gallery-arrow-previous"
              onClick={() => showImage(-1)}
              type="button"
            >
              <ArrowIcon direction="previous" />
            </button>
            <button
              aria-label={t("projects.nextImage")}
              className="project-gallery-arrow project-gallery-arrow-next"
              onClick={() => showImage(1)}
              type="button"
            >
              <ArrowIcon direction="next" />
            </button>
          </>
        )}
      </div>

      {images.length > 1 && (
        <div className="project-gallery-thumbnails" aria-label={t("projects.imageGalleryAria")}>
          {images.map((image, index) => (
            <button
              aria-label={t("projects.showImageAria", { index: index + 1, alt: image.alt })}
              aria-pressed={safeIndex === index}
              className={`project-gallery-thumbnail${safeIndex === index ? " is-active" : ""}`}
              key={`${image.alt}-${index}`}
              onClick={() => setActiveIndex(index)}
              type="button"
            >
              <GalleryImage image={image} project={project} />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
