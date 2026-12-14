"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useLayoutEffect,
  useMemo,
  useState,
} from "react";
import type { ReactNode } from "react";

export type Lang = "fr" | "en";
export type Phrase = { fr: string; en: string };
export type Messages = Record<string, Phrase>;
export type Localized<T> = Record<Lang, T>;
export type Vars = Record<string, string | number>;

const STORAGE_KEY = "portfolio-lang";

const useIsomorphicLayoutEffect =
  typeof window !== "undefined" ? useLayoutEffect : useEffect;

type I18nValue = { lang: Lang; setLang: (lang: Lang) => void };

const I18nContext = createContext<I18nValue>({ lang: "fr", setLang: () => {} });

function readStoredLang(): Lang | null {
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    return stored === "en" || stored === "fr" ? stored : null;
  } catch {
    return null;
  }
}

export function I18nProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>("fr");

  // Restaure la langue mémorisée avant le premier affichage : aucune bascule visible.
  useIsomorphicLayoutEffect(() => {
    const stored = readStoredLang();
    if (stored) setLangState(stored);
  }, []);

  useIsomorphicLayoutEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  const setLang = useCallback((next: Lang) => {
    setLangState(next);
    try {
      window.localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // Stockage indisponible : la langue reste active pour la session en cours.
    }
  }, []);

  const value = useMemo(() => ({ lang, setLang }), [lang, setLang]);

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}

export function useLang(): Lang {
  return useContext(I18nContext).lang;
}

export function useSetLang(): (lang: Lang) => void {
  return useContext(I18nContext).setLang;
}

/** Traduit une clé d'un dictionnaire, avec remplacement des jetons `{nom}`. */
export function useT(messages: Messages) {
  const { lang } = useContext(I18nContext);

  return useCallback(
    (key: string, vars?: Vars) => {
      const phrase = messages[key];
      const text = phrase ? phrase[lang] : key;
      if (!vars) return text;
      return text.replace(/\{(\w+)\}/g, (_, name: string) => String(vars[name] ?? ""));
    },
    [messages, lang],
  );
}

/** Renvoie la variante française ou anglaise d'un contenu structuré. */
export function useLocalized<T>(content: Localized<T>): T {
  const { lang } = useContext(I18nContext);
  return content[lang];
}
