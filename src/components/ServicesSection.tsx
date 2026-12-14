import { readProjectsForRender } from "../lib/projects-store";
import ServicesGrid from "./ServicesGrid";

export default async function ServicesSection() {
  const { services } = await readProjectsForRender();

  if (!services.length) return null;

  return <ServicesGrid services={services} />;
}
