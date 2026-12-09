import type { HomeContent } from "../types";

export const home: HomeContent = {
  hero: {
    title: "Audit yang teliti, laporan keuangan yang dapat dipercaya.",
    description:
      "PT PASTI membantu perusahaan memastikan laporan keuangannya akurat, transparan, dan dapat dipertanggungjawabkan kepada pemilik, regulator, dan pihak ketiga.",
    primaryCta: "Hubungi Kami",
    secondaryCta: "Lihat Layanan",
    ledgerTitle: "Alur pemeriksaan",
    ledgerSteps: [
      { title: "Perencanaan", text: "Memahami bisnis dan menetapkan ruang lingkup audit." },
      { title: "Pelaksanaan", text: "Menguji bukti dan catatan akuntansi secara sistematis." },
      { title: "Pelaporan", text: "Menyampaikan hasil dengan bahasa yang jelas." },
      { title: "Tindak lanjut", text: "Membahas temuan bersama manajemen." },
    ],
  },
  services: {
    title: "Layanan kami",
    description:
      "Pilih layanan sesuai kebutuhan perusahaan Anda. Tim kami akan membantu menentukan ruang lingkup yang tepat.",
    linkLabel: "Pelajari",
    allLabel: "Semua layanan",
    items: [
      {
        slug: "audit-laporan-keuangan",
        title: "Audit Laporan Keuangan",
        text: "Pemeriksaan independen atas laporan keuangan untuk memberikan keyakinan bagi pemangku kepentingan.",
      },
      {
        slug: "audit-internal",
        title: "Audit Internal",
        text: "Penilaian atas pengendalian internal dan proses bisnis untuk memperkuat tata kelola perusahaan.",
      },
      {
        slug: "reviu-laporan-keuangan",
        title: "Reviu Laporan Keuangan",
        text: "Tinjauan atas laporan keuangan dengan lingkup yang lebih terbatas dibanding audit.",
      },
      {
        slug: "konsultasi-keuangan",
        title: "Konsultasi Keuangan",
        text: "Pendampingan atas isu pelaporan, akuntansi, dan pengelolaan keuangan perusahaan.",
      },
    ],
  },
  intro: {
    title: "Tentang PT PASTI",
    statement:
      "Kami bekerja di bidang audit keuangan, dengan keyakinan bahwa angka yang diperiksa dengan baik membantu perusahaan mengambil keputusan dengan lebih tenang.",
    paragraphs: [
      "PT PASTI melayani perusahaan yang membutuhkan pemeriksaan keuangan yang independen dan terdokumentasi. Setiap penugasan kami jalankan dengan komunikasi terbuka sejak perencanaan hingga laporan akhir.",
    ],
    linkLabel: "Kenali PT PASTI",
  },
  why: {
    title: "Mengapa memilih PT PASTI",
    description: "Prinsip yang kami pegang dalam setiap penugasan.",
    items: [
      { title: "Independen dan objektif", text: "Kesimpulan kami didasarkan pada bukti, bukan pada harapan siapa pun." },
      { title: "Proses yang transparan", text: "Anda mengetahui ruang lingkup, jadwal, dan temuan sejak awal, tanpa kejutan di akhir." },
      { title: "Komunikasi yang jelas", text: "Hasil audit kami sampaikan dalam bahasa yang dapat dipahami manajemen dan pemilik." },
      { title: "Kerahasiaan terjaga", text: "Data keuangan Anda diperlakukan sebagai informasi rahasia selama dan setelah penugasan." },
    ],
  },
  stats: { title: "PT PASTI dalam angka" },
  clients: {
    title: "Dipercaya oleh",
    description: "Perusahaan yang pernah bekerja sama dengan kami.",
  },
  insights: {
    title: "Wawasan terbaru",
    description: "Artikel seputar audit, akuntansi, dan regulasi keuangan.",
    allLabel: "Semua artikel",
    emptyLabel: "Artikel akan tampil di sini setelah diterbitkan.",
  },
  cta: {
    title: "Ingin berdiskusi tentang kebutuhan audit perusahaan Anda?",
    description: "Ceritakan kebutuhan Anda. Kami akan menghubungi Anda untuk membahas ruang lingkup penugasan.",
    primary: "Hubungi Kami",
    whatsapp: "Chat WhatsApp",
  },
};
