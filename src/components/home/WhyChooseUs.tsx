import { getContent } from "@/content";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function WhyChooseUs() {
  const { why } = getContent().home;
  return (
    <section className="on-dark bg-navy-900 py-20 text-white sm:py-28" aria-labelledby="why-title">
      <Container className="grid gap-12 lg:grid-cols-12">
        <div id="why-title" className="lg:col-span-5">
          <div className="lg:sticky lg:top-28">
            <SectionHeading title={why.title} description={why.description} dark />
          </div>
        </div>
        <ul className="divide-y divide-white/15 border-y border-white/15 lg:col-span-7">
          {why.items.map((item, i) => (
            <li key={item.title}>
              <Reveal delay={i * 0.06} className="grid gap-2 py-7 sm:grid-cols-[14rem_1fr] sm:gap-8">
                <h3 className="text-2xl text-gold-400">{item.title}</h3>
                <p className="text-navy-100">{item.text}</p>
              </Reveal>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
