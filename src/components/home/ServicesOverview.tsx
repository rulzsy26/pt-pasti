import Link from "next/link";
import { ArrowRight, ClipboardCheck, Compass, FileSearch, ShieldCheck } from "lucide-react";
import { getContent } from "@/content";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

const icons = [FileSearch, ShieldCheck, ClipboardCheck, Compass];

export function ServicesOverview() {
  const { services } = getContent().home;
  return (
    <section className="py-20 sm:py-28" aria-labelledby="services-title">
      <Container>
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <div id="services-title">
            <SectionHeading title={services.title} description={services.description} />
          </div>
          <Link href="/layanan" className="inline-flex items-center gap-2 font-semibold text-brand-600 hover:underline">
            {services.allLabel}
            <ArrowRight className="size-4" aria-hidden />
          </Link>
        </div>

        <ul className="mt-12 grid border-l border-t border-navy-100 sm:grid-cols-2 lg:grid-cols-4">
          {services.items.map((item, i) => {
            const Icon = icons[i % icons.length];
            return (
              <li key={item.slug} className="border-b border-r border-navy-100">
                <Reveal delay={i * 0.08} className="h-full">
                  <Link
                    href={`/layanan/${item.slug}`}
                    className="group flex h-full flex-col p-7 transition-colors hover:bg-mist"
                  >
                    <Icon className="size-8 text-navy-900" strokeWidth={1.5} aria-hidden />
                    <h3 className="mt-6 text-2xl leading-snug">{item.title}</h3>
                    <p className="mt-3 flex-1 text-[0.95rem] text-navy-700">{item.text}</p>
                    <span className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-brand-600">
                      {services.linkLabel}
                      <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden />
                    </span>
                  </Link>
                </Reveal>
              </li>
            );
          })}
        </ul>
      </Container>
    </section>
  );
}
