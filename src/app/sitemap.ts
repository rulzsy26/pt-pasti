import type { MetadataRoute } from "next";
import { absoluteUrl } from "@/config/site";
import { services } from "@/data/dummy/services";
import { getInsightSlugs } from "@/lib/insights";

const staticRoutes = ["", "/tentang-kami", "/layanan", "/tim", "/klien", "/wawasan", "/kontak"];

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const paths = [
    ...staticRoutes,
    ...services.map((s) => `/layanan/${s.slug}`),
    ...(await getInsightSlugs()).map((s) => `/wawasan/${s}`),
  ];
  return paths.map((p) => ({
    url: absoluteUrl(p || "/"),
    changeFrequency: "monthly",
    priority: p === "" ? 1 : 0.7,
  }));
}
