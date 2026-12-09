import { home as homeId } from "./id/home";
import type { HomeContent } from "./types";

export type Locale = "id"; // tambahkan "en" saat terjemahan tersedia

const dictionaries: Record<Locale, { home: HomeContent }> = {
  id: { home: homeId },
};

export function getContent(locale: Locale = "id") {
  return dictionaries[locale];
}
