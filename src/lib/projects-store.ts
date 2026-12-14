import { promises as fs } from "node:fs";
import path from "node:path";
import { connection } from "next/server";
import { defaultProjects, type ProjectsData } from "./design-projects";

const DATA_DIRECTORY = path.join(process.cwd(), "data");
const DATA_FILE = path.join(DATA_DIRECTORY, "projects.json");

function normalize(value: unknown): ProjectsData {
  if (!value || typeof value !== "object") return defaultProjects;
  const record = value as Partial<ProjectsData>;
  return {
    design: Array.isArray(record.design) ? record.design : defaultProjects.design,
    application: Array.isArray(record.application) ? record.application : [],
    website: Array.isArray(record.website) ? record.website : [],
    services: Array.isArray(record.services) ? record.services : defaultProjects.services,
  };
}

/** Lecture brute : utilisable depuis les Route Handlers (déjà dynamiques). */
export async function readProjects(): Promise<ProjectsData> {
  try {
    const raw = await fs.readFile(DATA_FILE, "utf8");
    return normalize(JSON.parse(raw));
  } catch {
    return defaultProjects;
  }
}

/**
 * Lecture destinée au rendu : `connection()` force la lecture à chaque requête,
 * afin que les projets ajoutés dans l’admin apparaissent immédiatement sur le site.
 */
export async function readProjectsForRender(): Promise<ProjectsData> {
  await connection();
  return readProjects();
}

export async function writeProjects(data: ProjectsData): Promise<void> {
  await fs.mkdir(DATA_DIRECTORY, { recursive: true });
  await fs.writeFile(DATA_FILE, JSON.stringify(normalize(data), null, 2), "utf8");
}
