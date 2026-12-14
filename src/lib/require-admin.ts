import { getSessionCookie, getUserFromRefreshToken, resolveRole } from "./firebase-auth";

/**
 * Vérifie que la requête provient d’une session administrateur valide.
 * Toute erreur (session absente, expirée ou Firebase indisponible) est
 * traitée comme un refus.
 */
export async function isAdminRequest(): Promise<boolean> {
  const token = await getSessionCookie();
  if (!token) return false;

  try {
    const session = await getUserFromRefreshToken(token);
    return resolveRole(session.email) === "admin";
  } catch {
    return false;
  }
}
