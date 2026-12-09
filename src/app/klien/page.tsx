import type { Metadata } from "next";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { Container } from "@/components/ui/Container";
import { PageHeader } from "@/components/ui/PageHeader";
import { clients, testimonials } from "@/data/dummy/team";

export const metadata: Metadata = {
  title: "Klien",
  description: "Perusahaan yang bekerja sama dengan PT PASTI dan testimoni mereka.",
  alternates: { canonical: "/klien" },
};

export default function ClientsPage() {
  return (
    <>
      <Breadcrumb items={[{ label: "Klien" }]} />
      <PageHeader title="Klien kami" description="Perusahaan yang mempercayakan pemeriksaan keuangannya kepada kami." />
      <section className="py-20">
        <Container>
          <ul className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-4">
            {clients.map((c) => (
              <li key={c.name} className="grid min-h-28 place-items-center rounded-sm border border-navy-100 p-4 text-center">
                <span>
                  <span className="block font-serif text-lg leading-snug text-navy-900">{c.name}</span>
                  <span className="mt-1 block text-sm text-navy-700">{c.sector}</span>
                </span>
              </li>
            ))}
          </ul>
        </Container>
      </section>
      <section className="bg-mist py-20" aria-labelledby="testimoni">
        <Container>
          <h2 id="testimoni" className="text-3xl">Testimoni</h2>
          <ul className="mt-8 grid gap-6 md:grid-cols-2">
            {testimonials.map((t) => (
              <li key={t.company}>
                <figure className="h-full rounded-sm bg-white p-8">
                  <blockquote className="font-serif text-2xl leading-snug">“{t.quote}”</blockquote>
                  <figcaption className="mt-5 text-navy-700"><span className="font-semibold text-navy-900">{t.name}</span>, {t.company}</figcaption>
                </figure>
              </li>
            ))}
          </ul>
        </Container>
      </section>
    </>
  );
}
