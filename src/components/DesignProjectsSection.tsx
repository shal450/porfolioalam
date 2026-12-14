import { readProjectsForRender } from "../lib/projects-store";
import DesignGallery from "./DesignGallery";

export default async function DesignProjectsSection() {
  const { design } = await readProjectsForRender();
  return <DesignGallery projects={design} />;
}
