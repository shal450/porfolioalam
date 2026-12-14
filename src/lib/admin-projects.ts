import type { ProjectImage } from "./design-projects";

export function makeProjectId(prefix = "projet") {
  return `${prefix}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`;
}

export function slugify(value: string) {
  return value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 60);
}

export function uniqueSlug(value: string, taken: string[]) {
  const base = slugify(value) || makeProjectId("projet");
  if (!taken.includes(base)) return base;
  let index = 2;
  while (taken.includes(`${base}-${index}`)) index += 1;
  return `${base}-${index}`;
}

/** Téléverse des fichiers choisie sur l’ordinateur et renvoie leurs URL publiques. */
export async function uploadProjectImages(
  files: File[],
  alt: string,
): Promise<ProjectImage[]> {
  if (!files.length) return [];
  const form = new FormData();
  files.forEach((file) => form.append("files", file));

  const response = await fetch("/api/upload", { method: "POST", body: form });
  const data = (await response.json().catch(() => null)) as { urls?: string[]; message?: string } | null;

  if (!response.ok) {
    throw new Error(data?.message ?? "Le téléversement a échoué.");
  }

  return (data?.urls ?? []).map((src) => ({ src, alt }));
}
