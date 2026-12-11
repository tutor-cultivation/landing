import "server-only";
import { lang } from "next/root-params";
import { notFound } from "next/navigation";
import { hasLocale, type Locale } from "./config";
import type en from "../../messages/en.json";

export type Dictionary = typeof en;

const dictionaries: Record<Locale, () => Promise<Dictionary>> = {
  de: () => import("../../messages/de.json").then((m) => m.default),
  en: () => import("../../messages/en.json").then((m) => m.default),
};

/** Current locale from the [lang] root segment. Server Components only. */
export async function getLocale(): Promise<Locale> {
  const value = await lang();
  if (!hasLocale(value)) notFound();
  return value;
}

/** Messages for the current locale. Pass the slices a Client Component needs as props. */
export async function getDictionary(): Promise<Dictionary> {
  return dictionaries[await getLocale()]();
}
