import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Check } from "lucide-react";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { PageHeader } from "@/components/ui/PageHeader";
import { JsonLd } from "@/components/seo/JsonLd";
import { absoluteUrl, siteConfig } from "@/config/site";
import { getService, services } from "@/data/dummy/services";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const service = getService((await params).slug);
  if (!service) return {};
  return {
    title: service.title,
    description: service.summary,
    alternates: { canonical: `/layanan/${service.slug}` },
    openGraph: { title: service.title, description: service.summary, url: `/layanan/${service.slug}` },
  };
}

export default async function ServiceDetailPage({ params }: Props) {
  const service = getService((await params).slug);
  if (!service) notFound();

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Service",
          name: service.title,
          description: service.summary,
          url: absoluteUrl(`/layanan/${service.slug}`),
          provider: { "@type": "AccountingService", name: siteConfig.name, url: siteConfig.url },
        }}
      />
      <Breadcrumb items={[{ label: "Layanan", href: "/layanan" }, { label: service.title }]} />
      <PageHeader title={service.title} description={service.summary} />

      <section className="py-20">
        <Container className="grid gap-14 lg:grid-cols-12">
          <div className="space-y-12 lg:col-span-8">
            <div>
              <h2 className="text-3xl">Gambaran umum</h2>
              <p className="mt-4 text-lg text-navy-700">{service.overview}</p>
            </div>
            <div>
              <h2 className="text-3xl">Ruang lingkup</h2>
              <ul className="mt-4 space-y-3">
                {service.scope.map((item) => (
                  <li key={item} className="flex gap-3 text-lg text-navy-700">
                    <Check className="mt-1.5 size-5 shrink-0 text-gold-700" aria-hidden /> {item}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h2 className="text-3xl">Tahapan kerja</h2>
              <ol className="mt-4 divide-y divide-navy-100 border-y border-navy-100">
                {service.process.map((p, i) => (
                  <li key={p.title} className="grid gap-1 py-5 sm:grid-cols-[12rem_1fr] sm:gap-6">
                    <h3 className="text-xl">{i + 1}. {p.title}</h3>
                    <p className="text-navy-700">{p.text}</p>
                  </li>
                ))}
              </ol>
            </div>
          </div>

          <aside className="lg:col-span-4">
            <div className="rounded-sm bg-mist p-7 lg:sticky lg:top-28">
              <h2 className="text-2xl">Hasil yang Anda terima</h2>
              <ul className="mt-4 space-y-2 text-navy-700">
                {service.deliverables.map((d) => <li key={d}>• {d}</li>)}
              </ul>
              <Button href="/kontak" variant="navy" className="mt-6 w-full">Konsultasikan kebutuhan Anda</Button>
            </div>
          </aside>
        </Container>
      </section>
    </>
  );
}
