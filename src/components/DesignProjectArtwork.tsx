import type { DesignProject } from "../lib/design-projects";

export default function DesignProjectArtwork({
  project,
  detail = false,
}: {
  project: Pick<DesignProject, "number" | "preview" | "style">;
  detail?: boolean;
}) {
  return (
    <div
      className={`project-art project-art-${project.style}${detail ? " project-detail-art" : ""}`}
      aria-hidden="true"
    >
      <span className="project-art-index">{project.number}</span>
      <span className="project-art-shape" />
      <strong>{project.preview}</strong>
    </div>
  );
}
