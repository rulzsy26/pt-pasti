import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { Container } from "@/components/ui/Container";
import { JsonLd } from "@/components/seo/JsonLd";
import { absoluteUrl, siteConfig } from "@/config/site";
import { getInsightBySlug, getInsightSlugs } from "@/lib/insights";

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  return (await getInsightSlugs()).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const a = await getInsightBySlug((await params).slug);
  if (!a) return {};
  return {
    title: a.title,
    description: a.excerpt,
    alternates: { canonical: `/wawasan/${a.slug}` },
    openGraph: { type: "article", title: a.title, description: a.excerpt, publishedTime: a.publishedAt },
  };
}

export default async function ArticlePage({ params }: Props) {
  const a = await getInsightBySlug((await params).slug);
  if (!a) notFound();
  const date = new Intl.DateTimeFormat("id-ID", { dateStyle: "long" }).format(new Date(a.publishedAt));

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Article",
          headline: a.title,
          description: a.excerpt,
          datePublished: a.publishedAt,
          mainEntityOfPage: absoluteUrl(`/wawasan/${a.slug}`),
          author: { "@type": "Organization", name: siteConfig.name },
          publisher: { "@type": "Organization", name: siteConfig.name },
        }}
      />
      <Breadcrumb items={[{ label: "Wawasan", href: "/wawasan" }, { label: a.title }]} />
      <article className="py-16">
        <Container className="max-w-3xl">
          <p className="text-navy-700">
            <Link href={`/wawasan?kategori=${encodeURIComponent(a.category)}`} className="font-semibold text-gold-700 hover:underline">{a.category}</Link>
            {" · "}<time dateTime={a.publishedAt}>{date}</time>{" · "}{a.readingMinutes} menit baca
          </p>
          <h1 className="mt-3 text-4xl leading-tight sm:text-5xl">{a.title}</h1>
          <div className="mt-10 space-y-5 text-lg leading-8 text-navy-800">
            {a.body.map((p) => <p key={p}>{p}</p>)}
          </div>
          <Link href="/wawasan" className="mt-10 inline-block font-semibold text-brand-600 hover:underline">← Semua artikel</Link>
        </Container>
      </article>
    </>
  );
}
