import {
  authErrorResponse,
  FirebaseAuthApiError,
  isSameOriginRequest,
  readJsonRequest,
  sendPasswordResetEmail,
} from "../../../../lib/firebase-auth";

const resetMessage =
  "Si cette adresse est associée à un compte, un e-mail de réinitialisation va être envoyé.";

export async function POST(request: Request) {
  if (!isSameOriginRequest(request)) {
    return Response.json({ message: "Requête non autorisée." }, { status: 403 });
  }

  const body = await readJsonRequest(request);
  const email = typeof body?.email === "string" ? body.email.trim().toLowerCase() : "";

  if (!email || email.length > 254) {
    return Response.json({ message: "Saisis une adresse e-mail valide." }, { status: 400 });
  }

  try {
    await sendPasswordResetEmail(email);
    return Response.json({ message: resetMessage });
  } catch (error) {
    if (
      error instanceof FirebaseAuthApiError &&
      ["EMAIL_NOT_FOUND", "INVALID_EMAIL"].includes(error.code)
    ) {
      return Response.json({ message: resetMessage });
    }
    return authErrorResponse(error);
  }
}
