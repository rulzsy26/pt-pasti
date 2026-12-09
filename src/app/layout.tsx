import type { Metadata, Viewport } from "next";
import "@fontsource-variable/newsreader";
import "@fontsource-variable/public-sans";
import "./globals.css";
import { siteConfig } from "@/config/site";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { BackToTop } from "@/components/layout/BackToTop";
import { WhatsAppButton } from "@/components/layout/WhatsAppButton";
import { Providers } from "@/components/ui/Providers";
import { JsonLd } from "@/components/seo/JsonLd";

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: { default: `${siteConfig.name} | Jasa Audit Keuangan`, template: `%s | ${siteConfig.name}` },
  description: siteConfig.description,
  applicationName: siteConfig.name,
  openGraph: {
    type: "website",
    locale: "id_ID",
    siteName: siteConfig.name,
    title: `${siteConfig.name} | Jasa Audit Keuangan`,
    description: siteConfig.description,
  },
  alternates: { canonical: "/" },
};

export const viewport: Viewport = { themeColor: "#102A43" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const { contact, social } = siteConfig;
  const sameAs = [social.linkedin, social.instagram].filter(Boolean);

  return (
    <html lang="id">
      <body className="flex min-h-dvh flex-col antialiased">
        <JsonLd
          data={{
            "@context": "https://schema.org",
            "@type": "AccountingService",
            name: siteConfig.legalName || siteConfig.name,
            url: siteConfig.url,
            description: siteConfig.description,
            ...(contact.email && { email: contact.email }),
            ...(contact.phone && { telephone: contact.phone }),
            ...(contact.address && { address: { "@type": "PostalAddress", streetAddress: contact.address, addressCountry: "ID" } }),
            ...(sameAs.length > 0 && { sameAs }),
          }}
        />
        <a
          href="#konten"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-sm focus:bg-gold-400 focus:px-4 focus:py-2 focus:font-semibold focus:text-navy-950"
        >
          Lewati ke konten utama
        </a>
        <Providers>
          <Navbar />
          <main id="konten" className="flex-1">{children}</main>
          <Footer />
          <WhatsAppButton />
          <BackToTop />
        </Providers>
      </body>
    </html>
  );
}
