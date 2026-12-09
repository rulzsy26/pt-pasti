import { MessageCircle } from "lucide-react";
import { contactNav } from "@/config/navigation";
import { siteConfig } from "@/config/site";
import { getContent } from "@/content";
import { whatsappLink } from "@/lib/utils";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";

export function ContactCta() {
  const { cta } = getContent().home;
  const wa = siteConfig.contact.whatsapp;
  return (
    <section className="on-dark ledger-lines bg-navy-950 py-20 text-white sm:py-24" aria-labelledby="cta-title">
      <Container className="grid items-center gap-8 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <h2 id="cta-title" className="text-3xl leading-tight sm:text-4xl">{cta.title}</h2>
          <p className="mt-4 max-w-xl text-lg text-navy-300">{cta.description}</p>
        </div>
        <div className="flex flex-col gap-3 sm:flex-row lg:col-span-5 lg:justify-end">
          <Button href={contactNav.href} variant="gold">{cta.primary}</Button>
          {wa && (
            <Button href={whatsappLink(wa)} external variant="outlineLight">
              <MessageCircle className="size-4" aria-hidden />
              {cta.whatsapp}
            </Button>
          )}
        </div>
      </Container>
    </section>
  );
}
