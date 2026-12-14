"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import type { FormEvent } from "react";
import ProfileMark from "./ProfileMark";
import { useT } from "../lib/i18n";
import { authMessages } from "../lib/messages/auth";

type AuthMode = "login" | "register" | "reset";
type UserRole = "admin" | "client";
type AuthResponse = { email?: string | null; role?: UserRole | null; message?: string };
type Translator = (key: string, vars?: Record<string, string | number>) => string;

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

async function requestAuthApi(
  path: string,
  method: "GET" | "POST",
  payload: object | undefined,
  t: Translator,
) {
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
    if (error instanceof SyntaxError) throw new Error(t("auth.errorInvalid"));
    throw error;
  }

  if (!isRecord(data)) throw new Error(t("auth.errorInvalid"));

  const result: AuthResponse = {
    email: typeof data.email === "string" || data.email === null ? data.email : undefined,
    role: data.role === "admin" || data.role === "client" ? data.role : null,
    message: typeof data.message === "string" ? data.message : undefined,
  };
  if (!response.ok) throw new Error(result.message ?? t("auth.errorRequest"));
  return result;
}

export default function AuthForm({ mode }: { mode: AuthMode }) {
  const t = useT(authMessages);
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
    requestAuthApi("/api/auth/session", "GET", undefined, t)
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
          setError(t("auth.errorServer"));
        } else if (cause instanceof Error) {
          setError(cause.message);
        } else {
          throw cause;
        }
      });

    return () => {
      active = false;
    };
  }, [mode, t]);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setNotice("");
    const formData = new FormData(event.currentTarget);
    const email = String(formData.get("email") ?? "").trim();
    const password = String(formData.get("password") ?? "");

    if (mode === "register" && password !== formData.get("confirmPassword")) {
      setError(t("auth.errorPassword"));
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
      const result = await requestAuthApi(path, "POST", payload, t);

      if (mode === "reset") {
        setNotice(result.message ?? t("auth.noticeReset"));
      } else {
        setSignedInEmail(result.email ?? email);
        setRole(result.role ?? null);
        setAuthenticated(true);
        if (result.role === "admin") {
          router.replace("/tableau-de-bord");
          return;
        }
        setNotice(mode === "register" ? t("auth.noticeRegistered") : t("auth.noticeLogin"));
      }
    } catch (cause: unknown) {
      if (cause instanceof TypeError) {
        setError(t("auth.errorServer"));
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
      await requestAuthApi("/api/auth/logout", "POST", {}, t);
      setAuthenticated(false);
      setSignedInEmail("");
      setRole(null);
      setNotice(t("auth.noticeLogout"));
    } catch (cause: unknown) {
      if (cause instanceof TypeError) {
        setError(t("auth.errorServer"));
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
    mode === "login" ? t("auth.loginTitle") : mode === "register" ? t("auth.registerTitle") : t("auth.resetTitle");
  const description =
    mode === "login"
      ? t("auth.loginDesc")
      : mode === "register"
        ? t("auth.registerDesc")
        : t("auth.resetDesc");

  return (
    <main className="login-page">
      <section className="container login-page-inner">
        <div className="login-card">
          <ProfileMark className="login-icon" />
          <p className="section-kicker">{t("auth.space")}</p>
          <h1>{authenticated ? t("auth.space") : title}</h1>
          <p className="login-message">
            {authenticated
              ? t("auth.connectedAs", { email: signedInEmail })
              : description}
          </p>

          {error && <p className="auth-feedback auth-feedback-error" role="alert">{error}</p>}
          {notice && <p className="auth-feedback" role="status">{notice}</p>}

          {authenticated ? (
            <div className="auth-signed-in-actions">
              {role === "admin" && (
                <Link className="button button-primary" href="/tableau-de-bord">
                  {t("auth.openDashboard")}
                </Link>
              )}
              <button
                className="button button-secondary"
                type="button"
                disabled={busy}
                onClick={handleLogout}
              >
                {busy ? t("auth.loggingOut") : t("auth.logout")}
              </button>
              <Link className="login-contact-link" href="/">{t("auth.backHome")}</Link>
            </div>
          ) : (
            <form className="auth-form" onSubmit={handleSubmit}>
              <label className="auth-field">
                {t("auth.emailLabel")}
                <input
                  autoComplete="email"
                  name="email"
                  placeholder={t("auth.emailPlaceholder")}
                  required
                  type="email"
                />
              </label>
              {mode !== "reset" && (
                <label className="auth-field">
                  {t("auth.passwordLabel")}
                  <input
                    autoComplete={mode === "login" ? "current-password" : "new-password"}
                    minLength={mode === "register" ? 8 : undefined}
                    name="password"
                    placeholder={mode === "register" ? t("auth.passwordPlaceholderRegister") : t("auth.passwordPlaceholder")}
                    required
                    type="password"
                  />
                </label>
              )}
              {mode === "register" && (
                <label className="auth-field">
                  {t("auth.confirmLabel")}
                  <input
                    autoComplete="new-password"
                    minLength={8}
                    name="confirmPassword"
                    placeholder={t("auth.confirmPlaceholder")}
                    required
                    type="password"
                  />
                </label>
              )}
              <button className="button button-primary" type="submit" disabled={busy}>
                {busy
                  ? t("auth.wait")
                  : mode === "login"
                    ? t("auth.submitLogin")
                    : mode === "register"
                      ? t("auth.submitRegister")
                      : t("auth.submitReset")}
              </button>
            </form>
          )}

          {!authenticated && (
            <nav className="auth-links" aria-label={t("auth.accountOptions")}>
              {mode === "login" && (
                <>
                  <Link href="/mot-de-passe-oublie">{t("auth.forgot")}</Link>
                  <p>{t("auth.noAccount")} <Link href="/inscription">{t("auth.createAccount")}</Link></p>
                </>
              )}
              {mode === "register" && (
                <p>{t("auth.hasAccount")} <Link href="/connexion">{t("auth.submitLogin")}</Link></p>
              )}
              {mode === "reset" && (
                <Link href="/connexion">{t("auth.backToLogin")}</Link>
              )}
            </nav>
          )}
        </div>
      </section>
    </main>
  );
}
