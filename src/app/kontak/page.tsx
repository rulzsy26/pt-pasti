import type { Metadata } from "next";
import { Clock, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { ContactForm } from "@/components/forms/ContactForm";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { PageHeader } from "@/components/ui/PageHeader";
import { siteConfig } from "@/config/site";
import { whatsappLink } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Hubungi Kami",
  description:
    "Hubungi PT PASTI untuk berdiskusi tentang kebutuhan audit dan layanan keuangan perusahaan Anda.",
  alternates: { canonical: "/kontak" },
};

export default function ContactPage() {
  const c = siteConfig.contact;
  const rows = [
    { icon: MapPin, label: "Alamat", value: c.address },
    {
      icon: Phone,
      label: "Telepon",
      value: c.phone,
      href: `tel:${c.phone.replace(/\s/g, "")}`,
    },
    { icon: Mail, label: "Email", value: c.email, href: `mailto:${c.email}` },
    { icon: Clock, label: "Jam kerja", value: c.officeHours },
  ].filter((r) => r.value);

  return (
    <>
      <Breadcrumb items={[{ label: "Hubungi Kami" }]} />
      <PageHeader
        title="Hubungi kami"
        description="Ceritakan kebutuhan Anda. Kami akan membalas secepatnya."
      />
      <section className="py-20">
        <Container className="grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <h2 className="text-3xl">Kirim pesan</h2>
            <div className="mt-8">
              <ContactForm />
            </div>
          </div>
          <aside className="space-y-8 lg:col-span-5">
            <ul className="space-y-5">
              {rows.map(({ icon: Icon, label, value, href }) => (
                <li key={label} className="flex gap-4">
                  <Icon
                    className="mt-1 size-5 shrink-0 text-gold-700"
                    aria-hidden
                  />
                  <div>
                    <p className="text-sm font-semibold text-navy-700">
                      {label}
                    </p>
                    {href ? (
                      <a
                        href={href}
                        className="text-lg hover:text-brand-600 hover:underline"
                      >
                        {value}
                      </a>
                    ) : (
                      <p className="text-lg">{value}</p>
                    )}
                  </div>
                </li>
              ))}
            </ul>
            {c.whatsapp && (
              <Button
                href={whatsappLink(
                  c.whatsapp,
                  "Halo PT PASTI, saya ingin berkonsultasi mengenai layanan audit.",
                )}
                external
                variant="navy"
              >
                <MessageCircle className="size-4" aria-hidden /> Chat WhatsApp
              </Button>
            )}

            <div>
              <h3 className="mb-4 text-xl font-semibold">Lokasi PT. PASTI</h3>
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3966.7382543572044!2d106.92970637499018!3d-6.165796293821521!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e698bfacd10168f%3A0x5e12d2773a356fd8!2sHusnarul%20fotocopy!5e0!3m2!1sid!2sid!4v1796797606966!5m2!1sid!2sid"
                title="Lokasi PT. PASTI"
                loading="lazy"
                className="aspect-video w-full rounded-xl border-0"
                allowFullScreen
                referrerPolicy="strict-origin-when-cross-origin"
              />
              <a
                href="https://maps.app.goo.gl/qUq1fGW4hiwY4HVX9"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 inline-block text-sm font-medium text-gold-700 hover:underline"
              >
                Buka di Google Maps →
              </a>
            </div>
          </aside>
        </Container>
      </section>
    </>
  );
}
