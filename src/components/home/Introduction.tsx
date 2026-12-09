import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { getContent } from "@/content";
import { Container } from "@/components/ui/Container";

export function Introduction() {
  const { intro } = getContent().home;
  return (
    <section className="bg-mist py-20 sm:py-28" aria-labelledby="intro-title">
      <Container className="grid gap-10 lg:grid-cols-12">
        <h2 id="intro-title" className="font-sans text-lg font-semibold tracking-normal text-gold-700 lg:col-span-3">
          {intro.title}
        </h2>
        <div className="lg:col-span-9">
          <p className="max-w-4xl font-serif text-3xl leading-snug sm:text-4xl">{intro.statement}</p>
          <div className="mt-8 max-w-2xl space-y-4 text-lg text-navy-700">
            {intro.paragraphs.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
          <Link href="/tentang-kami" className="mt-8 inline-flex items-center gap-2 font-semibold text-brand-600 hover:underline">
            {intro.linkLabel}
            <ArrowRight className="size-4" aria-hidden />
          </Link>
        </div>
      </Container>
    </section>
  );
}
