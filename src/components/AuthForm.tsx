"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import type { FormEvent } from "react";
import ProfileMark from "./ProfileMark";

type AuthMode = "login" | "register" | "reset";
type UserRole = "admin" | "client";
type AuthResponse = { email?: string | null; role?: UserRole | null; message?: string };

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

async function requestAuthApi(path: string, method: "GET" | "POST", payload?: object) {
  const response = await fetch(path, {
    method,
    headers: payload ? { "Content-Type": "application/json" } : undefined,
    body: payload ? JSON.stringify(payload) : undefined,
    cache: "no-store",
  });

  let data: unknown;
  try {
    data = await response.json();
  } catch (error) {
    if (error instanceof SyntaxError) throw new Error("Le serveur a renvoyé une réponse invalide.");
    throw error;
  }

  if (!isRecord(data)) throw new Error("Le serveur a renvoyé une réponse invalide.");

  const result: AuthResponse = {
    email: typeof data.email === "string" || data.email === null ? data.email : undefined,
    role: data.role === "admin" || data.role === "client" ? data.role : null,
    message: typeof data.message === "string" ? data.message : undefined,
  };
  if (!response.ok) throw new Error(result.message ?? "La demande n’a pas abouti. Réessaie.");
  return result;
}

export default function AuthForm({ mode }: { mode: AuthMode }) {
  const router = useRouter();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [signedInEmail, setSignedInEmail] = useState("");
  const [role, setRole] = useState<UserRole | null>(null);
  const [authenticated, setAuthenticated] = useState(false);

  useEffect(() => {
    if (mode !== "login") return;

    let active = true;
    requestAuthApi("/api/auth/session", "GET")
      .then((result) => {
        if (active && result.email) {
          setSignedInEmail(result.email);
          setRole(result.role ?? null);
          setAuthenticated(true);
        }
      })
      .catch((cause: unknown) => {
        if (!active) return;
        if (cause instanceof TypeError) {
          setError("Impossible de joindre le serveur. Vérifie ta connexion.");
        } else if (cause instanceof Error) {
          setError(cause.message);
        } else {
          throw cause;
        }
      });

    return () => {
      active = false;
    };
  }, [mode]);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setNotice("");
    const formData = new FormData(event.currentTarget);
    const email = String(formData.get("email") ?? "").trim();
    const password = String(formData.get("password") ?? "");

    if (mode === "register" && password !== formData.get("confirmPassword")) {
      setError("Les mots de passe ne correspondent pas.");
      return;
    }

    setBusy(true);
    try {
      const path =
        mode === "login"
          ? "/api/auth/login"
          : mode === "register"
            ? "/api/auth/register"
            : "/api/auth/reset-password";
      const payload =
        mode === "reset" ? { email } : { email, password };
      const result = await requestAuthApi(path, "POST", payload);

      if (mode === "reset") {
        setNotice(result.message ?? "Vérifie ta boîte e-mail pour les prochaines étapes.");
      } else {
        setSignedInEmail(result.email ?? email);
        setRole(result.role ?? null);
        setAuthenticated(true);
        if (result.role === "admin") {
          router.replace("/tableau-de-bord");
          return;
        }
        setNotice(mode === "register" ? "Ton compte a été créé." : "Connexion réussie.");
      }
    } catch (cause: unknown) {
      if (cause instanceof TypeError) {
        setError("Impossible de joindre le serveur. Vérifie ta connexion.");
      } else if (cause instanceof Error) {
        setError(cause.message);
      } else {
        throw cause;
      }
    } finally {
      setBusy(false);
    }
  }

  async function handleLogout() {
    setBusy(true);
    setError("");
    try {
      await requestAuthApi("/api/auth/logout", "POST", {});
      setAuthenticated(false);
      setSignedInEmail("");
      setRole(null);
      setNotice("Tu es déconnecté.");
    } catch (cause: unknown) {
      if (cause instanceof TypeError) {
        setError("Impossible de joindre le serveur. Vérifie ta connexion.");
      } else if (cause instanceof Error) {
        setError(cause.message);
      } else {
        throw cause;
      }
    } finally {
      setBusy(false);
    }
  }

  const title =
    mode === "login" ? "Connexion" : mode === "register" ? "Créer un compte" : "Mot de passe oublié";
  const description =
    mode === "login"
      ? "Connecte-toi à ton espace personnel."
      : mode === "register"
        ? "Crée ton espace personnel avec ton adresse e-mail."
        : "Saisis ton adresse e-mail pour recevoir un lien de réinitialisation.";

  return (
    <main className="login-page">
      <section className="container login-page-inner">
        <div className="login-card">
          <ProfileMark className="login-icon" />
          <p className="section-kicker">Espace personnel</p>
          <h1>{authenticated ? "Espace personnel" : title}</h1>
          <p className="login-message">
            {authenticated
              ? `Connecté en tant que ${signedInEmail}.`
              : description}
          </p>

          {error && <p className="auth-feedback auth-feedback-error" role="alert">{error}</p>}
          {notice && <p className="auth-feedback" role="status">{notice}</p>}

          {authenticated ? (
            <div className="auth-signed-in-actions">
              {role === "admin" && (
                <Link className="button button-primary" href="/tableau-de-bord">
                  Ouvrir le tableau de bord
                </Link>
              )}
              <button
                className="button button-secondary"
                type="button"
                disabled={busy}
                onClick={handleLogout}
              >
                {busy ? "Déconnexion…" : "Se déconnecter"}
              </button>
              <Link className="login-contact-link" href="/">Retour à l’accueil</Link>
            </div>
          ) : (
            <form className="auth-form" onSubmit={handleSubmit}>
              <label className="auth-field">
                Adresse e-mail
                <input
                  autoComplete="email"
                  name="email"
                  placeholder="nom@exemple.com"
                  required
                  type="email"
                />
              </label>
              {mode !== "reset" && (
                <label className="auth-field">
                  Mot de passe
                  <input
                    autoComplete={mode === "login" ? "current-password" : "new-password"}
                    minLength={mode === "register" ? 8 : undefined}
                    name="password"
                    placeholder={mode === "register" ? "8 caractères minimum" : "Ton mot de passe"}
                    required
                    type="password"
                  />
                </label>
              )}
              {mode === "register" && (
                <label className="auth-field">
                  Confirmer le mot de passe
                  <input
                    autoComplete="new-password"
                    minLength={8}
                    name="confirmPassword"
                    placeholder="Confirme ton mot de passe"
                    required
                    type="password"
                  />
                </label>
              )}
              <button className="button button-primary" type="submit" disabled={busy}>
                {busy
                  ? "Patiente…"
                  : mode === "login"
                    ? "Se connecter"
                    : mode === "register"
                      ? "Créer mon compte"
                      : "Envoyer le lien"}
              </button>
            </form>
          )}

          {!authenticated && (
            <nav className="auth-links" aria-label="Options du compte">
              {mode === "login" && (
                <>
                  <Link href="/mot-de-passe-oublie">Mot de passe oublié ?</Link>
                  <p>Pas encore de compte ? <Link href="/inscription">Créer un compte</Link></p>
                </>
              )}
              {mode === "register" && (
                <p>Déjà un compte ? <Link href="/connexion">Se connecter</Link></p>
              )}
              {mode === "reset" && (
                <Link href="/connexion">Retour à la connexion</Link>
              )}
            </nav>
          )}
        </div>
      </section>
    </main>
  );
}
