import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
import { mainNav } from "@/config/navigation";
import { showPlaceholders, siteConfig } from "@/config/site";
import { getContent } from "@/content";
import { Container } from "@/components/ui/Container";
import { Logo } from "./Logo";

function ContactLine({ icon: Icon, value, href }: { icon: typeof Mail; value: string; href?: string }) {
  if (!value && !showPlaceholders) return null;
  return (
    <li className="flex gap-3">
      <Icon className="mt-1 size-4 shrink-0 text-gold-400" aria-hidden />
      {value ? (
        href ? (
          <a href={href} className="hover:text-white hover:underline">{value}</a>
        ) : (
          <span>{value}</span>
        )
      ) : (
        <span className="italic text-navy-300/60">Belum diisi</span>
      )}
    </li>
  );
}

export function Footer() {
  const { services } = getContent().home;
  const { contact } = siteConfig;

  return (
    <footer className="on-dark bg-navy-950 text-navy-300">
      <Container className="grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <Logo light />
          <p className="mt-5 max-w-sm text-[0.95rem]">{siteConfig.description}</p>
        </div>

        <nav aria-label="Navigasi footer" className="lg:col-span-2">
          <h2 className="font-sans text-base font-semibold tracking-normal text-white">Halaman</h2>
          <ul className="mt-4 space-y-2.5 text-[0.95rem]">
            {mainNav.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="hover:text-white hover:underline">{item.label}</Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label="Layanan" className="lg:col-span-3">
          <h2 className="font-sans text-base font-semibold tracking-normal text-white">Layanan</h2>
          <ul className="mt-4 space-y-2.5 text-[0.95rem]">
            {services.items.map((s) => (
              <li key={s.slug}>
                <Link href={`/layanan/${s.slug}`} className="hover:text-white hover:underline">{s.title}</Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="lg:col-span-3">
          <h2 className="font-sans text-base font-semibold tracking-normal text-white">Kontak</h2>
          <ul className="mt-4 space-y-3 text-[0.95rem]">
            <ContactLine icon={MapPin} value={contact.address} />
            <ContactLine icon={Phone} value={contact.phone} href={contact.phone ? `tel:${contact.phone.replace(/\s/g, "")}` : undefined} />
            <ContactLine icon={Mail} value={contact.email} href={contact.email ? `mailto:${contact.email}` : undefined} />
          </ul>
        </div>
      </Container>

      <div className="border-t border-white/10">
        <Container className="flex flex-col gap-2 py-6 text-sm sm:flex-row sm:justify-between">
          <p>© {new Date().getFullYear()} {siteConfig.legalName || siteConfig.name}. Hak cipta dilindungi.</p>
          <p>Kebijakan privasi akan tersedia di sini.</p>
        </Container>
      </div>
    </footer>
  );
}
