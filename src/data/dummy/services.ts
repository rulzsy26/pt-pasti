import type { ServiceDetail } from "../types";

// DUMMY: deskripsi umum. Sesuaikan dengan layanan dan metodologi resmi PT PASTI.
export const services: ServiceDetail[] = [
  {
    slug: "audit-laporan-keuangan",
    title: "Audit Laporan Keuangan",
    summary: "Pemeriksaan independen atas laporan keuangan untuk memberikan keyakinan bagi pemangku kepentingan.",
    overview:
      "Audit laporan keuangan adalah pemeriksaan atas laporan keuangan perusahaan oleh pihak independen. Tujuannya memberi keyakinan memadai bahwa laporan tersebut bebas dari salah saji material.",
    scope: [
      "Pemahaman bisnis dan penilaian risiko",
      "Pengujian saldo akun dan transaksi",
      "Evaluasi estimasi dan kebijakan akuntansi",
      "Komunikasi temuan kepada manajemen dan pihak yang bertanggung jawab atas tata kelola",
    ],
    process: [
      { title: "Perencanaan", text: "Menetapkan ruang lingkup, jadwal, dan tim penugasan bersama manajemen." },
      { title: "Pelaksanaan", text: "Mengumpulkan dan menguji bukti audit atas akun-akun yang signifikan." },
      { title: "Pelaporan", text: "Menyusun laporan auditor independen dan membahas hasilnya." },
    ],
    deliverables: ["Laporan auditor independen", "Surat manajemen berisi temuan dan saran"],
  },
  {
    slug: "audit-internal",
    title: "Audit Internal",
    summary: "Penilaian atas pengendalian internal dan proses bisnis untuk memperkuat tata kelola perusahaan.",
    overview:
      "Audit internal menilai kecukupan dan efektivitas pengendalian internal, manajemen risiko, dan proses tata kelola, sehingga manajemen dapat memperbaiki kelemahan sebelum menjadi masalah.",
    scope: [
      "Pemetaan proses bisnis dan risiko utama",
      "Pengujian efektivitas pengendalian internal",
      "Penilaian kepatuhan terhadap kebijakan perusahaan",
      "Rekomendasi perbaikan yang dapat ditindaklanjuti",
    ],
    process: [
      { title: "Pemetaan proses", text: "Memahami alur kerja dan titik risiko pada area yang diperiksa." },
      { title: "Pengujian", text: "Menguji pengendalian melalui sampel transaksi dan dokumen." },
      { title: "Rekomendasi", text: "Menyampaikan temuan beserta langkah perbaikan yang realistis." },
    ],
    deliverables: ["Laporan hasil audit internal", "Matriks temuan dan rencana tindak lanjut"],
  },
  {
    slug: "reviu-laporan-keuangan",
    title: "Reviu Laporan Keuangan",
    summary: "Tinjauan atas laporan keuangan dengan lingkup yang lebih terbatas dibanding audit.",
    overview:
      "Reviu laporan keuangan memberikan keyakinan terbatas melalui prosedur analitis dan permintaan keterangan. Lingkupnya lebih sempit dibanding audit, sehingga cocok untuk kebutuhan tertentu.",
    scope: [
      "Prosedur analitis atas laporan keuangan",
      "Permintaan keterangan kepada manajemen",
      "Evaluasi kewajaran penyajian secara umum",
    ],
    process: [
      { title: "Diskusi kebutuhan", text: "Memastikan reviu sesuai dengan tujuan dan pihak penerima laporan." },
      { title: "Prosedur reviu", text: "Menjalankan prosedur analitis dan permintaan keterangan." },
      { title: "Pelaporan", text: "Menyampaikan laporan hasil reviu." },
    ],
    deliverables: ["Laporan hasil reviu"],
  },
  {
    slug: "konsultasi-keuangan",
    title: "Konsultasi Keuangan",
    summary: "Pendampingan atas isu pelaporan, akuntansi, dan pengelolaan keuangan perusahaan.",
    overview:
      "Konsultasi keuangan membantu manajemen menjawab pertanyaan spesifik tentang pelaporan, kebijakan akuntansi, dan pengelolaan keuangan, dengan rekomendasi yang praktis.",
    scope: [
      "Telaah kebijakan dan prosedur akuntansi",
      "Pendampingan penyusunan laporan keuangan",
      "Diskusi isu pelaporan dan pengendalian keuangan",
    ],
    process: [
      { title: "Identifikasi masalah", text: "Memahami pertanyaan dan konteks bisnis Anda." },
      { title: "Analisis", text: "Menelaah data dan praktik yang berjalan." },
      { title: "Rekomendasi", text: "Menyampaikan saran tertulis yang dapat langsung diterapkan." },
    ],
    deliverables: ["Memorandum atau laporan rekomendasi"],
  },
];

export const getService = (slug: string) => services.find((s) => s.slug === slug);
