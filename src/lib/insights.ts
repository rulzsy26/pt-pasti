import { articles } from "@/data/dummy/articles";
import type { Article } from "@/data/types";

export type InsightSummary = Omit<Article, "body">;

export interface InsightQuery {
  q?: string;
  category?: string;
  page?: number;
  perPage?: number;
}

const sorted = [...articles].sort((a, b) => b.publishedAt.localeCompare(a.publishedAt));

/** Data layer artikel. Ganti isi fungsi-fungsi ini dengan query Sanity tanpa mengubah UI. */
export async function getInsights({ q = "", category = "", page = 1, perPage = 6 }: InsightQuery) {
  const term = q.trim().toLowerCase();
  const filtered = sorted.filter(
    (a) =>
      (!category || a.category === category) &&
      (!term || `${a.title} ${a.excerpt}`.toLowerCase().includes(term)),
  );
  const totalPages = Math.max(1, Math.ceil(filtered.length / perPage));
  const current = Math.min(Math.max(1, page), totalPages);
  return {
    items: filtered.slice((current - 1) * perPage, current * perPage) as InsightSummary[],
    total: filtered.length,
    page: current,
    totalPages,
  };
}

export async function getLatestInsights(limit = 3): Promise<InsightSummary[]> {
  return sorted.slice(0, limit);
}

export async function getInsightBySlug(slug: string) {
  return sorted.find((a) => a.slug === slug);
}

export async function getInsightSlugs() {
  return sorted.map((a) => a.slug);
}

export async function getInsightCategories() {
  return Array.from(new Set(sorted.map((a) => a.category)));
}
