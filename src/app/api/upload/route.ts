import { promises as fs } from "node:fs";
import path from "node:path";
import { isSameOriginRequest } from "../../../lib/firebase-auth";
import { isAdminRequest } from "../../../lib/require-admin";

const UPLOAD_DIRECTORY = path.join(process.cwd(), "public", "uploads");
const MAX_FILE_SIZE = 8 * 1024 * 1024;

const EXTENSIONS: Record<string, string> = {
  "image/jpeg": "jpg",
  "image/png": "png",
  "image/webp": "webp",
  "image/gif": "gif",
  "image/avif": "avif",
  "image/svg+xml": "svg",
};

export async function POST(request: Request) {
  if (!isSameOriginRequest(request)) {
    return Response.json({ message: "Requête non autorisée." }, { status: 403 });
  }
  if (!(await isAdminRequest())) {
    return Response.json({ message: "Accès refusé." }, { status: 401 });
  }

  let form: FormData;
  try {
    form = await request.formData();
  } catch {
    return Response.json({ message: "Téléversement illisible." }, { status: 400 });
  }

  const files = form.getAll("files").filter((entry): entry is File => entry instanceof File);
  if (!files.length) {
    return Response.json({ message: "Aucun fichier reçu." }, { status: 400 });
  }

  try {
    await fs.mkdir(UPLOAD_DIRECTORY, { recursive: true });
  } catch (error) {
    console.error("[api/upload] dossier inaccessible :", error);
    return Response.json({ message: "Téléversement indisponible sur ce serveur." }, { status: 500 });
  }

  const urls: string[] = [];

  for (const file of files) {
    const extension = EXTENSIONS[file.type];
    if (!extension) {
      return Response.json(
        { message: `Format non pris en charge : ${file.type || "inconnu"}.` },
        { status: 400 },
      );
    }
    if (file.size > MAX_FILE_SIZE) {
      return Response.json({ message: "Image trop volumineuse (max 8 Mo)." }, { status: 400 });
    }

    const name = `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}.${extension}`;
    const buffer = Buffer.from(await file.arrayBuffer());
    await fs.writeFile(path.join(UPLOAD_DIRECTORY, name), buffer);
    urls.push(`/uploads/${name}`);
  }

  return Response.json({ urls });
}
