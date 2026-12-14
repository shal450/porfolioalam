import {
  authErrorResponse,
  clearSessionCookie,
  getSessionCookie,
  getUserFromRefreshToken,
  isExpiredOrInvalidSession,
  resolveRole,
  setSessionCookie,
} from "../../../../lib/firebase-auth";

export async function GET() {
  const refreshToken = await getSessionCookie();
  if (!refreshToken) return Response.json({ email: null, role: null });

  try {
    const session = await getUserFromRefreshToken(refreshToken);
    await setSessionCookie(session.refreshToken);
    return Response.json({ email: session.email, role: resolveRole(session.email) });
  } catch (error) {
    if (isExpiredOrInvalidSession(error)) {
      await clearSessionCookie();
      return Response.json({ email: null, role: null });
    }
    return authErrorResponse(error);
  }
}
