import { clearSessionCookie, isSameOriginRequest } from "../../../../lib/firebase-auth";

export async function POST(request: Request) {
  if (!isSameOriginRequest(request)) {
    return Response.json({ message: "Requête non autorisée." }, { status: 403 });
  }

  await clearSessionCookie();
  return Response.json({ message: "Déconnexion réussie." });
}
