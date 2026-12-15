import en from "./locales/en.json";
import so from "./locales/so.json";
import ar from "./locales/ar.json";
import type { Lang } from "./farmerI18n";

export const dictionaries = { en, so, ar };
export function ownerName(lang: Lang): string { return dictionaries[lang].ownerName; }
export function localeFor(lang: Lang): string { return `${lang}-u-nu-latn`; }
export function browserLanguage(languages: readonly string[]): Lang {
  const language = languages[0]?.toLowerCase().split(/[-_]/)[0];
  return language === "ar" || language === "so" ? language : "en";
}
export function localizeOwner(text: string, lang: Lang): string {
  return text.replace(/Mohamed Mohamud SH Hassan|Mohamed M\. SH Hassan/g, ownerName(lang));
}