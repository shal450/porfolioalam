import {
  authLoginErrorResponse,
  isSameOriginRequest,
  readJsonRequest,
  resolveRole,
  setSessionCookie,
  signInWithPassword,
} from "../../../../lib/firebase-auth";

export async function POST(request: Request) {
  if (!isSameOriginRequest(request)) {
    return Response.json({ message: "Requête non autorisée." }, { status: 403 });
  }

  const body = await readJsonRequest(request);
  const email = typeof body?.email === "string" ? body.email.trim().toLowerCase() : "";
  const password = typeof body?.password === "string" ? body.password : "";

  if (!email || email.length > 254 || !password || password.length > 4096) {
    return Response.json({ message: "Vérifie ton adresse e-mail et ton mot de passe." }, { status: 400 });
  }

  try {
    const user = await signInWithPassword(email, password);
    await setSessionCookie(user.refreshToken);
    return Response.json({ email: user.email, role: resolveRole(user.email) });
  } catch (error) {
    return authLoginErrorResponse(error);
  }
}
