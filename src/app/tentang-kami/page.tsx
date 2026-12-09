import type { Metadata } from "next";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { Container } from "@/components/ui/Container";
import { PageHeader } from "@/components/ui/PageHeader";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";

export const metadata: Metadata = {
  title: "Tentang Kami",
  description: "Kenali PT PASTI: profil, visi dan misi, nilai, serta pendekatan kerja kami di bidang audit keuangan.",
  alternates: { canonical: "/tentang-kami" },
};

const values = [
  { title: "Integritas", text: "Kami jujur dalam menyampaikan temuan, apa pun hasilnya." },
  { title: "Independensi", text: "Kesimpulan kami berdasar bukti, bebas dari kepentingan pihak mana pun." },
  { title: "Profesionalisme", text: "Kami bekerja sesuai standar profesi dan terus mengembangkan kompetensi." },
  { title: "Kerahasiaan", text: "Informasi klien kami jaga sebagai data rahasia." },
];
const approach = [
  { title: "Memahami bisnis Anda", text: "Setiap penugasan dimulai dari memahami industri, proses, dan risiko perusahaan." },
  { title: "Bekerja dengan jadwal yang jelas", text: "Ruang lingkup dan tenggat disepakati di awal dan dikomunikasikan selama penugasan." },
  { title: "Melaporkan dengan terang", text: "Temuan disampaikan dalam bahasa yang dapat langsung ditindaklanjuti manajemen." },
];

export default function AboutPage() {
  return (
    <>
      <Breadcrumb items={[{ label: "Tentang Kami" }]} />
      <PageHeader title="Tentang PT PASTI" description="Firma yang bergerak di bidang audit keuangan, dengan komitmen pada ketelitian dan transparansi." />

      <section className="py-20" aria-labelledby="overview">
        <Container className="grid gap-10 lg:grid-cols-12">
          <h2 id="overview" className="text-3xl lg:col-span-4">Profil perusahaan</h2>
          <div className="space-y-4 text-lg text-navy-700 lg:col-span-8">
            <p>PT PASTI adalah perusahaan yang bergerak di bidang audit keuangan. Kami membantu perusahaan memastikan laporan keuangannya dapat dipercaya oleh pemilik, regulator, dan pihak ketiga.</p>
            <p>Latar belakang pendirian, tahun berdiri, dan perjalanan perusahaan akan dilengkapi di bagian ini setelah informasi resmi tersedia.</p>
          </div>
        </Container>
      </section>

      <section className="bg-mist py-20" aria-labelledby="vision">
        <Container className="grid gap-10 md:grid-cols-2">
          <div>
            <h2 id="vision" className="text-3xl">Visi</h2>
            <p className="mt-4 text-lg text-navy-700">Menjadi mitra audit yang dipercaya karena ketelitian, independensi, dan keterbukaan.</p>
          </div>
          <div>
            <h2 className="text-3xl">Misi</h2>
            <ul className="mt-4 list-disc space-y-2 pl-5 text-lg text-navy-700">
              <li>Memberikan layanan audit yang objektif dan berkualitas.</li>
              <li>Menjaga komunikasi yang terbuka dengan klien.</li>
              <li>Mengembangkan kompetensi tim secara berkelanjutan.</li>
            </ul>
          </div>
        </Container>
      </section>

      <section className="py-20" aria-labelledby="values">
        <Container>
          <div id="values"><SectionHeading title="Nilai perusahaan" /></div>
          <ul className="mt-10 grid border-l border-t border-navy-100 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((v) => (
              <li key={v.title} className="border-b border-r border-navy-100 p-7">
                <h3 className="text-2xl">{v.title}</h3>
                <p className="mt-3 text-navy-700">{v.text}</p>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <section className="on-dark bg-navy-900 py-20 text-white" aria-labelledby="approach">
        <Container className="grid gap-12 lg:grid-cols-12">
          <div id="approach" className="lg:col-span-4"><SectionHeading title="Pendekatan profesional" dark /></div>
          <ol className="divide-y divide-white/15 border-y border-white/15 lg:col-span-8">
            {approach.map((a, i) => (
              <li key={a.title} className="grid gap-2 py-6 sm:grid-cols-[16rem_1fr] sm:gap-8">
                <h3 className="text-2xl text-gold-400">{i + 1}. {a.title}</h3>
                <p className="text-navy-100">{a.text}</p>
              </li>
            ))}
          </ol>
        </Container>
      </section>

<section className="py-20" aria-labelledby="location">
  <Container>
    <div className="grid gap-10 lg:grid-cols-12">
      <div className="lg:col-span-4">
        <SectionHeading title="Lokasi Kami" />
        <p className="mt-4 text-navy-700">
          Temukan lokasi PT. PASTI melalui peta berikut.
        </p>
        <a
          href="https://maps.app.goo.gl/qUq1fGW4hiwY4HVX9"
          target="_blank"
          rel="noopener noreferrer"
          className="mt-4 inline-flex text-gold-600 underline"
        >
          Buka di Google Maps →
        </a>
      </div>

      <div className="overflow-hidden rounded-2xl border border-navy-100 lg:col-span-8">
        <iframe
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3966.7382543572044!2d106.92970637499018!3d-6.165796293821521!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e698bfacd10168f%3A0x5e12d2773a356fd8!2sHusnarul%20fotocopy!5e0!3m2!1sid!2sid!4v1796797606966!5m2!1sid!2sid"
          width="100%"
          height="400"
          style={{ border: 0 }}
          allowFullScreen
          loading="lazy"
          referrerPolicy="strict-origin-when-cross-origin"
          title="Lokasi Husnarul Fotocopy di Google Maps"
        />
      </div>
    </div>
  </Container>
</section>

      <section className="py-20" aria-labelledby="credentials">
        <Container className="max-w-3xl">
          <h2 id="credentials" className="text-3xl">Kredensial</h2>
          <p className="mt-4 text-lg text-navy-700">Izin usaha, keanggotaan asosiasi profesi, dan sertifikasi akan dicantumkan di sini setelah dokumennya diverifikasi.</p>
          <Button href="/kontak" variant="navy" className="mt-8">Hubungi Kami</Button>
        </Container>
      </section>
    </>
  );
}
