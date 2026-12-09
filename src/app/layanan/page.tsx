import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { Container } from "@/components/ui/Container";
import { PageHeader } from "@/components/ui/PageHeader";
import { services } from "@/data/dummy/services";

export const metadata: Metadata = {
  title: "Layanan",
  description: "Layanan PT PASTI: audit laporan keuangan, audit internal, reviu laporan keuangan, dan konsultasi keuangan.",
  alternates: { canonical: "/layanan" },
};

export default function ServicesPage() {
  return (
    <>
      <Breadcrumb items={[{ label: "Layanan" }]} />
      <PageHeader title="Layanan kami" description="Pilih layanan sesuai kebutuhan perusahaan Anda." />
      <section className="py-20">
        <Container>
          <ul className="grid gap-6 md:grid-cols-2">
            {services.map((s) => (
              <li key={s.slug}>
                <Link href={`/layanan/${s.slug}`} className="group flex h-full flex-col rounded-sm border border-navy-100 p-8 transition-colors hover:border-gold-400 hover:bg-mist">
                  <h2 className="text-3xl">{s.title}</h2>
                  <p className="mt-3 flex-1 text-lg text-navy-700">{s.summary}</p>
                  <span className="mt-6 inline-flex items-center gap-2 font-semibold text-brand-600">
                    Lihat detail <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </Container>
      </section>
    </>
  );
}
