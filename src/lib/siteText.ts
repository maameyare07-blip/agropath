import { dictionaries, localizeOwner } from "./localization";
import type { Lang } from "./farmerI18n";

export function translateText(text: string, lang: Lang, values: Record<string, string | number> = {}): string {
  const key = text.replace(/\s+/g, " ").trim();
  const translations: Record<string, string> = dictionaries[lang].text;
  const translated = translations[key] ?? text;
  return localizeOwner(translated.replace(/\{(\w+)\}/g, (match, name: string) =>
    Object.prototype.hasOwnProperty.call(values, name) ? String(values[name]) : match,
  ), lang);
}

/** Do not expose untranslated provider/internal messages to visitors. */
export function localizedError(message: string, lang: Lang): string {
  const translated = translateText(message, lang);
  return lang === "en" || translated !== message ? translated : dictionaries[lang].farmer.error;
}