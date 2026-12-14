import { readProjectsForRender } from "../lib/projects-store";
import ProjectShowcase from "./ProjectShowcase";

export default async function ShowcaseSection({ kind }: { kind: "application" | "website" }) {
  const projects = await readProjectsForRender();
  return <ProjectShowcase projects={projects[kind]} showFilters={kind === "application"} />;
}
