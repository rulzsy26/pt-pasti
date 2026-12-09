import Image from "next/image";
import { showPlaceholders } from "@/config/site";
import { getContent } from "@/content";
import { clients } from "@/lib/home-data";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function Clients() {
  const { clients: copy } = getContent().home;
  if (clients.length === 0 && !showPlaceholders) return null;

  return (
    <section className="py-20 sm:py-24" aria-labelledby="clients-title">
      <Container>
        <div id="clients-title">
          <SectionHeading title={copy.title} description={copy.description} />
        </div>
        <ul className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
          {clients.length > 0
            ? clients.map((c) => (
                <li key={c.name} className="grid min-h-24 place-items-center rounded-sm border border-navy-100 p-4">
                  {c.logo ? (
                    <Image src={c.logo} alt={c.name} width={140} height={56} className="max-h-12 w-auto object-contain" />
                  ) : (
                    <span className="text-center">
                      <span className="block font-serif text-base leading-snug text-navy-900">{c.name}</span>
                      {c.sector && <span className="mt-1 block text-xs text-navy-700">{c.sector}</span>}
                    </span>
                  )}
                </li>
              ))
            : Array.from({ length: 6 }, (_, i) => (
                <li key={i} className="grid h-24 place-items-center rounded-sm border border-dashed border-navy-300 text-sm text-navy-700">
                  Logo klien
                </li>
              ))}
        </ul>
      </Container>
    </section>
  );
}
