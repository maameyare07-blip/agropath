import en from "./locales/en.json";
import type { Lang } from "./farmerI18n";

type Dictionary = { ownerName: string; language: { label: string; short: string; direction: string }; farmer: typeof en.farmer; text: Record<string, string> };
const files = import.meta.glob<Dictionary>("./locales/*.json", { eager: true, import: "default" });
export const dictionaries: Record<string, Dictionary> = Object.fromEntries(
  Object.entries(files).map(([path, dictionary]) => [path.split("/").pop()!.replace(".json", ""), dictionary]),
);
export function ownerName(lang: Lang): string { return dictionaries[lang].ownerName; }
export function localeFor(lang: Lang): string { return `${lang}-u-nu-latn`; }
export function browserLanguage(languages: readonly string[]): Lang {
  const language = languages[0]?.toLowerCase().split(/[-_]/)[0];
  return language && dictionaries[language] ? language : "en";
}
export function localizeOwner(text: string, lang: Lang): string {
  return text.replace(/Mohamed Mohamud SH Hassan|Mohamed M\. SH Hassan/g, ownerName(lang));
}