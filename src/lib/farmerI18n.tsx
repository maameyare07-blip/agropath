import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { translateText } from "./siteText";

export type Lang = "en" | "so" | "ar" | (string & {});

import en from "./locales/en.json";
import { browserLanguage, dictionaries, ownerName, localeFor } from "./localization";

export const LANGS = Object.entries(dictionaries).map(([code, dictionary]) => ({ code, label: dictionary.language.label, short: dictionary.language.short }));
const STORAGE_KEY = "site-lang";
type Ctx = { lang: Lang; t: typeof en.farmer; setLang: (l: Lang) => void; toggle: () => void };
const LangContext = createContext<Ctx | null>(null);

const readLang = (): Lang => {
  try {
    const v = localStorage.getItem(STORAGE_KEY) ?? localStorage.getItem("farmer-lang");
    if (v && dictionaries[v]) return v;
  } catch {
    // storage unavailable
  }
  return browserLanguage(typeof navigator === "undefined" ? [] : navigator.languages?.length ? navigator.languages : [navigator.language]);
};

export const FarmerLangProvider = ({ children }: { children: ReactNode }) => {
  const [lang, setLang] = useState<Lang>(readLang);
  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = dictionaries[lang].language.direction;
    try {
      localStorage.setItem(STORAGE_KEY, lang);
    } catch {
      // choice still applies for this visit
    }
  }, [lang]);
  const toggle = () => setLang((l) => (l === "en" ? "so" : l === "so" ? "ar" : "en"));
  return <LangContext.Provider value={{ lang, t: dictionaries[lang].farmer, setLang, toggle }}>{children}</LangContext.Provider>;
};

export const useFarmerLang = () => {
  const ctx = useContext(LangContext);
  if (!ctx) throw new Error("useFarmerLang must be used inside FarmerLangProvider");
  return ctx;
};

/** Site-wide language hook. */
export const useLang = useFarmerLang;

export const useText = () => {
  const { lang } = useFarmerLang();
  return (text: string, values?: Record<string, string | number>) => translateText(text, lang, values);
};

/** Pick the current-language entry from a per-component copy object. */
export function useCopy<T>(copy: Record<Lang, T>): T {
  return copy[useFarmerLang().lang];
}

/** The only source for the owner’s displayed name. */
export function useOwnerName() { return ownerName(useLang().lang); }
export function useLocale() { return localeFor(useLang().lang); }
