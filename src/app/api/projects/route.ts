import type { DesignProject, ProjectImage, Service, ShowcaseProject } from "../../../lib/design-projects";
import { readProjects, writeProjects } from "../../../lib/projects-store";
import { isAdminRequest } from "../../../lib/require-admin";
import { isSameOriginRequest, readJsonRequest } from "../../../lib/firebase-auth";

function asText(value: unknown, fallback = "") {
  return typeof value === "string" ? value.trim() : fallback;
}

function asImages(value: unknown): ProjectImage[] {
  if (!Array.isArray(value)) return [];
  return value
    .map((entry) => {
      if (!entry || typeof entry !== "object") return null;
      const record = entry as Record<string, unknown>;
      const src = asText(record.src);
      if (!src) return null;
      const variant =
        record.variant === "main" || record.variant === "detail" || record.variant === "alternate"
          ? record.variant
          : undefined;
      return { src, alt: asText(record.alt, "Image du projet"), ...(variant ? { variant } : {}) };
    })
    .filter((image): image is ProjectImage => image !== null);
}

function asDesignProjects(value: unknown): DesignProject[] {
  if (!Array.isArray(value)) return [];
  return value
    .map((entry) => {
      if (!entry || typeof entry !== "object") return null;
      const record = entry as Record<string, unknown>;
      const id = asText(record.id);
      const title = asText(record.title);
      if (!id || !title) return null;
      return {
        id,
        number: asText(record.number),
        slug: asText(record.slug, id),
        title,
        category: asText(record.category, "Flyers"),
        description: asText(record.description),
        summary: asText(record.summary),
        preview: asText(record.preview, title.toUpperCase()),
        style: asText(record.style, "flyer"),
        images: asImages(record.images),
      };
    })
    .filter((project): project is DesignProject => project !== null);
}

function asShowcaseProjects(value: unknown): ShowcaseProject[] {
  if (!Array.isArray(value)) return [];
  return value
    .map((entry) => {
      if (!entry || typeof entry !== "object") return null;
      const record = entry as Record<string, unknown>;
      const id = asText(record.id);
      const title = asText(record.title);
      if (!id || !title) return null;
      return {
        id,
        slug: asText(record.slug, id),
        title,
        category: asText(record.category),
        description: asText(record.description),
        online: record.online === true,
        link: asText(record.link),
        images: asImages(record.images),
      };
    })
    .filter((project): project is ShowcaseProject => project !== null);
}

function asServices(value: unknown): Service[] {
  if (!Array.isArray(value)) return [];
  return value
    .map((entry) => {
      if (!entry || typeof entry !== "object") return null;
      const record = entry as Record<string, unknown>;
      const id = asText(record.id);
      const title = asText(record.title);
      if (!id || !title) return null;
      return {
        id,
        title,
        price: asText(record.price),
        image: asText(record.image),
      };
    })
    .filter((service): service is Service => service !== null);
}

export async function GET() {
  const projects = await readProjects();
  return Response.json(projects);
}

export async function PUT(request: Request) {
  if (!isSameOriginRequest(request)) {
    return Response.json({ message: "Requête non autorisée." }, { status: 403 });
  }
  if (!(await isAdminRequest())) {
    return Response.json({ message: "Accès refusé." }, { status: 401 });
  }

  const body = await readJsonRequest(request);
  if (!body) {
    return Response.json({ message: "Données invalides." }, { status: 400 });
  }

  const projects = {
    design: asDesignProjects(body.design),
    application: asShowcaseProjects(body.application),
    website: asShowcaseProjects(body.website),
    services: asServices(body.services),
  };

  try {
    await writeProjects(projects);
  } catch (error) {
    console.error("[api/projects] écriture impossible :", error);
    return Response.json({ message: "Enregistrement impossible sur le serveur." }, { status: 500 });
  }

  return Response.json(projects);
}
