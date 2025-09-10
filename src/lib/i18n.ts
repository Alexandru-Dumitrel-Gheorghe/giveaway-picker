import ro from "@/locales/ro.json";
import en from "@/locales/en.json";
import de from "@/locales/de.json";

export type Locale = "ro" | "en" | "de";
const dicts = { ro, en, de } as const;

export function getDict(locale: Locale) {
  return dicts[locale] ?? dicts.ro;
}
