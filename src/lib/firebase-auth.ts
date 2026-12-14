import { cookies } from "next/headers";

const IDENTITY_TOOLKIT_URL = "https://identitytoolkit.googleapis.com/v1";
const SECURE_TOKEN_URL = "https://securetoken.googleapis.com/v1/token";
const SESSION_COOKIE = "firebase_refresh_token";
const SESSION_MAX_AGE = 60 * 60 * 24 * 30;

export class FirebaseConfigurationError extends Error {
  constructor() {
    super("Firebase Auth n’est pas configuré. Ajoute FIREBASE_WEB_API_KEY dans .env.local.");
    this.name = "FirebaseConfigurationError";
  }
}

export class FirebaseAuthApiError extends Error {
  constructor(readonly code: string) {
    super(code);
    this.name = "FirebaseAuthApiError";
  }
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function getApiKey() {
  const apiKey = process.env.FIREBASE_WEB_API_KEY;
  if (!apiKey) throw new FirebaseConfigurationError();
  return apiKey;
}

async function readFirebaseResponse(response: Response) {
  let body: unknown;
  try {
    body = await response.json();
  } catch (error) {
    if (error instanceof SyntaxError) throw new FirebaseAuthApiError("INVALID_RESPONSE");
    throw error;
  }

  if (!isRecord(body)) throw new FirebaseAuthApiError("INVALID_RESPONSE");

  if (!response.ok) {
    const firebaseError = body.error;
    const message =
      isRecord(firebaseError) && typeof firebaseError.message === "string"
        ? firebaseError.message
        : "AUTH_REQUEST_FAILED";
    throw new FirebaseAuthApiError(message.split(":")[0]);
  }

  return body;
}

async function fetchFirebase(url: string, init: RequestInit) {
  let response: Response;
  try {
    response = await fetch(url, { ...init, cache: "no-store" });
  } catch (error) {
    if (error instanceof TypeError) throw new FirebaseAuthApiError("NETWORK_REQUEST_FAILED");
    throw error;
  }
  return readFirebaseResponse(response);
}

async function postIdentityToolkit(
  operation: string,
  payload: Record<string, unknown>,
  locale?: string,
) {
  const headers: Record<string, string> = { "Content-Type": "application/json" };
  if (locale) headers["X-Firebase-Locale"] = locale;

  return fetchFirebase(
    `${IDENTITY_TOOLKIT_URL}/${operation}?key=${encodeURIComponent(getApiKey())}`,
    {
      method: "POST",
      headers,
      body: JSON.stringify(payload),
    },
  );
}

function getTokenPair(response: Record<string, unknown>) {
  if (
    typeof response.idToken !== "string" ||
    typeof response.refreshToken !== "string" ||
    typeof response.email !== "string"
  ) {
    throw new FirebaseAuthApiError("INVALID_RESPONSE");
  }

  return { email: response.email, refreshToken: response.refreshToken };
}

export async function signInWithPassword(email: string, password: string) {
  const response = await postIdentityToolkit("accounts:signInWithPassword", {
    email,
    password,
    returnSecureToken: true,
  });
  return getTokenPair(response);
}

export async function createPasswordAccount(email: string, password: string) {
  const response = await postIdentityToolkit("accounts:signUp", {
    email,
    password,
    returnSecureToken: true,
  });
  return getTokenPair(response);
}

export async function sendPasswordResetEmail(email: string) {
  await postIdentityToolkit(
    "accounts:sendOobCode",
    { requestType: "PASSWORD_RESET", email },
    "fr",
  );
}

export async function getUserFromRefreshToken(refreshToken: string) {
  const refreshed = await fetchFirebase(
    `${SECURE_TOKEN_URL}?key=${encodeURIComponent(getApiKey())}`,
    {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: new URLSearchParams({
        grant_type: "refresh_token",
        refresh_token: refreshToken,
      }),
    },
  );

  if (typeof refreshed.id_token !== "string" || typeof refreshed.refresh_token !== "string") {
    throw new FirebaseAuthApiError("INVALID_RESPONSE");
  }

  const lookup = await postIdentityToolkit("accounts:lookup", {
    idToken: refreshed.id_token,
  });
  const users = lookup.users;
  const user = Array.isArray(users) ? users[0] : undefined;
  if (!isRecord(user) || typeof user.email !== "string") {
    throw new FirebaseAuthApiError("INVALID_RESPONSE");
  }

  return { email: user.email, refreshToken: refreshed.refresh_token };
}

export async function readJsonRequest(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch (error) {
    if (error instanceof SyntaxError) return null;
    throw error;
  }
  return isRecord(body) ? body : null;
}

export function isSameOriginRequest(request: Request) {
  return request.headers.get("origin") === new URL(request.url).origin;
}

export async function setSessionCookie(refreshToken: string) {
  const cookieStore = await cookies();
  cookieStore.set(SESSION_COOKIE, refreshToken, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: SESSION_MAX_AGE,
  });
}

export async function getSessionCookie() {
  const cookieStore = await cookies();
  return cookieStore.get(SESSION_COOKIE)?.value;
}

export async function clearSessionCookie() {
  const cookieStore = await cookies();
  cookieStore.delete(SESSION_COOKIE);
}

export type UserRole = "admin" | "client";

function getAdminEmails() {
  return (process.env.ADMIN_EMAIL ?? "")
    .split(",")
    .map((value) => value.trim().toLowerCase())
    .filter(Boolean);
}

export function isAdminEmail(email: string) {
  const normalized = email.trim().toLowerCase();
  return normalized.length > 0 && getAdminEmails().includes(normalized);
}

export function resolveRole(email: string): UserRole {
  return isAdminEmail(email) ? "admin" : "client";
}

export function isExpiredOrInvalidSession(error: unknown) {
  return (
    error instanceof FirebaseAuthApiError &&
    ["INVALID_GRANT", "INVALID_REFRESH_TOKEN", "TOKEN_EXPIRED", "USER_DISABLED", "USER_NOT_FOUND"].includes(
      error.code,
    )
  );
}

const CONFIGURATION_ERROR_CODES = [
  "NETWORK_REQUEST_FAILED",
  "OPERATION_NOT_ALLOWED",
  "CONFIGURATION_NOT_FOUND",
  "PROJECT_NOT_FOUND",
  "PERMISSION_DENIED",
  "API_KEY_SERVICE_BLOCKED",
  "API_KEY_EXPIRED",
  "API_KEY_INVALID",
  "API_KEY_NOT_VALID",
];

const CREDENTIALS_MESSAGE = "Adresse e-mail ou mot de passe incorrect.";
const UNAVAILABLE_MESSAGE = "La connexion est momentanément indisponible. Réessaie plus tard.";

/**
 * Réponse d'erreur dédiée à la connexion : message unique quelle que soit la cause,
 * afin de ne jamais révéler si une adresse existe ou si le mot de passe est erroné.
 * La cause réelle n'est écrite que dans les journaux du serveur.
 */
export function authLoginErrorResponse(error: unknown) {
  console.error("[auth/login] échec de connexion :", error);

  if (error instanceof FirebaseConfigurationError) {
    return Response.json({ message: UNAVAILABLE_MESSAGE }, { status: 503 });
  }

  if (!(error instanceof FirebaseAuthApiError)) throw error;

  const unavailable = CONFIGURATION_ERROR_CODES.includes(error.code);
  return Response.json(
    { message: unavailable ? UNAVAILABLE_MESSAGE : CREDENTIALS_MESSAGE },
    { status: unavailable ? 503 : 400 },
  );
}

export function authErrorResponse(error: unknown) {
  if (error instanceof FirebaseConfigurationError) {
    return Response.json({ message: error.message }, { status: 503 });
  }

  if (!(error instanceof FirebaseAuthApiError)) throw error;

  const messages: Record<string, string> = {
    EMAIL_EXISTS: "Impossible de créer ce compte avec ces informations. Vérifie l’adresse ou connecte-toi.",
    INVALID_EMAIL: "Saisis une adresse e-mail valide.",
    WEAK_PASSWORD: "Choisis un mot de passe plus robuste, d’au moins 8 caractères.",
    EMAIL_NOT_FOUND: CREDENTIALS_MESSAGE,
    INVALID_PASSWORD: CREDENTIALS_MESSAGE,
    INVALID_LOGIN_CREDENTIALS: CREDENTIALS_MESSAGE,
    USER_NOT_FOUND: CREDENTIALS_MESSAGE,
    USER_DISABLED: "Ce compte est désactivé. Contacte l’assistance.",
    MISSING_PASSWORD: "Le mot de passe est requis.",
    CREDENTIAL_TOO_OLD_LOGIN_AGAIN: "Ta session a expiré. Reconnecte-toi.",
    TOO_MANY_ATTEMPTS_TRY_LATER: "Trop de tentatives. Réessaie un peu plus tard.",
    OPERATION_NOT_ALLOWED: "Active la connexion par e-mail et mot de passe dans Firebase.",
    CONFIGURATION_NOT_FOUND:
      "La connexion par e-mail et mot de passe n’est pas activée dans Firebase (Authentication → Sign-in method).",
    PROJECT_NOT_FOUND: "Projet Firebase introuvable. Vérifie la clé API configurée.",
    PERMISSION_DENIED: "Firebase a refusé la requête. Vérifie la configuration du projet.",
    API_KEY_SERVICE_BLOCKED:
      "L’API Identity Toolkit est désactivée pour cette clé. Active-la dans la Google Cloud Console.",
    API_KEY_EXPIRED: "La clé Firebase configurée a expiré.",
    API_KEY_INVALID: "La clé Firebase configurée est invalide.",
    API_KEY_NOT_VALID: "La clé Firebase configurée est invalide.",
    NETWORK_REQUEST_FAILED: "Firebase Auth est momentanément inaccessible. Réessaie.",
    INVALID_RESPONSE: "Firebase Auth a renvoyé une réponse invalide.",
  };

  const status =
    error.code === "TOO_MANY_ATTEMPTS_TRY_LATER"
      ? 429
      : CONFIGURATION_ERROR_CODES.includes(error.code)
        ? 503
        : 400;

  const message = messages[error.code];
  if (!message) {
    // Détail technique journalisé côté serveur, jamais renvoyé au client.
    console.error(`[Firebase Auth] code d’erreur non géré : ${error.code}`);
  }

  return Response.json({ message: message ?? "Une erreur est survenue. Réessaie." }, { status });
}
