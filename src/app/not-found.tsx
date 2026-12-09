import type { Metadata } from "next";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";

export const metadata: Metadata = { title: "Halaman tidak ditemukan", robots: { index: false } };

export default function NotFound() {
  return (
    <section className="py-24 sm:py-32">
      <Container className="max-w-2xl">
        <p className="font-serif text-7xl font-semibold text-gold-700">404</p>
        <h1 className="mt-4 text-4xl">Halaman tidak ditemukan</h1>
        <p className="mt-4 text-lg text-navy-700">
          Alamat yang Anda buka tidak tersedia atau sudah dipindahkan. Kembali ke beranda atau hubungi kami jika Anda membutuhkan bantuan.
        </p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <Button href="/" variant="navy">Kembali ke beranda</Button>
          <Button href="/kontak" variant="outline">Hubungi kami</Button>
        </div>
      </Container>
    </section>
  );
}
