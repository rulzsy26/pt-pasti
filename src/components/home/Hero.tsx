import { ArrowRight } from "lucide-react";
import { contactNav } from "@/config/navigation";
import { getContent } from "@/content";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { HeroVideo } from "./HeroVideo";
import { LedgerPanel } from "./LedgerPanel";

export function Hero() {
  const { hero } = getContent().home;
  return (
    <section className="on-dark relative isolate overflow-hidden bg-navy-900 text-white">
      <HeroVideo src="/video/hero.mp4" poster="/video/hero-poster.jpg" />
      <Container className="grid items-center gap-14 py-16 sm:py-20 lg:grid-cols-12 lg:py-28">
        <div className="lg:col-span-7">
          <h1 className="max-w-3xl text-4xl leading-[1.08] sm:text-5xl lg:text-6xl">{hero.title}</h1>
          <p className="mt-6 max-w-xl text-lg text-navy-300">{hero.description}</p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <Button href={contactNav.href} variant="gold">
              {hero.primaryCta}
              <ArrowRight className="size-4" aria-hidden />
            </Button>
            <Button href="/layanan" variant="outlineLight">
              {hero.secondaryCta}
            </Button>
          </div>
        </div>
        <div className="lg:col-span-5">
          <LedgerPanel title={hero.ledgerTitle} steps={hero.ledgerSteps} />
        </div>
      </Container>
    </section>
  );
}
