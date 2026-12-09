import type { Metadata } from "next";
import Link from "next/link";
import { Search } from "lucide-react";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { Container } from "@/components/ui/Container";
import { PageHeader } from "@/components/ui/PageHeader";
import { getInsightCategories, getInsights } from "@/lib/insights";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Wawasan",
  description: "Artikel seputar audit, akuntansi, keuangan, dan regulasi dari PT PASTI.",
  alternates: { canonical: "/wawasan" },
};

type Props = { searchParams: Promise<{ q?: string; kategori?: string; halaman?: string }> };

const dateFormat = new Intl.DateTimeFormat("id-ID", { dateStyle: "long" });

function href(params: { q?: string; kategori?: string; halaman?: number }) {
  const sp = new URLSearchParams();
  if (params.q) sp.set("q", params.q);
  if (params.kategori) sp.set("kategori", params.kategori);
  if (params.halaman && params.halaman > 1) sp.set("halaman", String(params.halaman));
  const qs = sp.toString();
  return qs ? `/wawasan?${qs}` : "/wawasan";
}

export default async function InsightsPage({ searchParams }: Props) {
  const { q = "", kategori = "", halaman } = await searchParams;
  const [categories, result] = await Promise.all([
    getInsightCategories(),
    getInsights({ q, category: kategori, page: Number(halaman) || 1 }),
  ]);

  return (
    <>
      <Breadcrumb items={[{ label: "Wawasan" }]} />
      <PageHeader title="Wawasan" description="Artikel seputar audit, akuntansi, keuangan, dan regulasi." />
      <section className="py-16">
        <Container>
          <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <nav aria-label="Kategori artikel" className="flex flex-wrap gap-2">
              {["", ...categories].map((c) => (
                <Link
                  key={c || "semua"}
                  href={href({ q, kategori: c })}
                  aria-current={kategori === c ? "page" : undefined}
                  className={cn(
                    "rounded-sm border px-4 py-2 text-sm font-semibold transition-colors",
                    kategori === c ? "border-navy-900 bg-navy-900 text-white" : "border-navy-100 text-navy-700 hover:border-navy-900",
                  )}
                >
                  {c || "Semua"}
                </Link>
              ))}
            </nav>
            <form action="/wawasan" role="search" className="flex w-full max-w-md gap-2">
              {kategori && <input type="hidden" name="kategori" value={kategori} />}
              <label className="sr-only" htmlFor="q">Cari artikel</label>
              <input id="q" name="q" defaultValue={q} placeholder="Cari artikel…" className="min-h-11 flex-1 rounded-sm border border-navy-300 px-4" />
              <button type="submit" aria-label="Cari" className="grid size-11 place-items-center rounded-sm bg-navy-900 text-white hover:bg-navy-800">
                <Search className="size-5" aria-hidden />
              </button>
            </form>
          </div>

          {result.items.length === 0 ? (
            <p className="mt-12 rounded-sm border border-dashed border-navy-300 p-10 text-center text-navy-700">
              Tidak ada artikel yang cocok. <Link href="/wawasan" className="font-semibold text-brand-600 underline">Lihat semua artikel</Link>
            </p>
          ) : (
            <ul className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {result.items.map((a) => (
                <li key={a.slug}>
                  <article className="flex h-full flex-col rounded-sm border border-navy-100 p-7 transition-shadow hover:shadow-md">
                    <p className="text-sm text-navy-700">
                      <span className="font-semibold text-gold-700">{a.category}</span> · <time dateTime={a.publishedAt}>{dateFormat.format(new Date(a.publishedAt))}</time>
                    </p>
                    <h2 className="mt-3 text-2xl leading-snug"><Link href={`/wawasan/${a.slug}`} className="hover:text-brand-600">{a.title}</Link></h2>
                    <p className="mt-3 text-[0.95rem] text-navy-700">{a.excerpt}</p>
                  </article>
                </li>
              ))}
            </ul>
          )}

          {result.totalPages > 1 && (
            <nav aria-label="Halaman" className="mt-12 flex flex-wrap justify-center gap-2">
              {Array.from({ length: result.totalPages }, (_, i) => i + 1).map((n) => (
                <Link
                  key={n}
                  href={href({ q, kategori, halaman: n })}
                  aria-current={n === result.page ? "page" : undefined}
                  className={cn("grid size-11 place-items-center rounded-sm border font-semibold", n === result.page ? "border-navy-900 bg-navy-900 text-white" : "border-navy-100 text-navy-700 hover:border-navy-900")}
                >
                  {n}
                </Link>
              ))}
            </nav>
          )}
        </Container>
      </section>
    </>
  );
}
