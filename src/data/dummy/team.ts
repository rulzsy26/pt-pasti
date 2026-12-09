import type { TeamMember, Testimonial } from "../types";

// FIKTIF: nama, angka, dan testimoni di file ini hanya contoh tampilan. Ganti dengan data resmi PT PASTI.
export const team: TeamMember[] = [
  {
    name: "Andhika Prasetyo",
    role: "Managing Partner",
    bio: "Memimpin penugasan audit laporan keuangan dan mendampingi manajemen klien dalam isu tata kelola. Berpengalaman lebih dari 15 tahun di bidang audit.",
    expertise: ["Audit laporan keuangan", "Tata kelola perusahaan"],
  },
  {
    name: "Ratna Wulandari",
    role: "Partner, Audit Internal",
    bio: "Fokus pada penilaian pengendalian internal dan manajemen risiko untuk perusahaan manufaktur dan distribusi.",
    expertise: ["Audit internal", "Manajemen risiko", "Pengendalian internal"],
  },
  {
    name: "Bagus Santoso",
    role: "Senior Manager",
    bio: "Mengelola tim lapangan pada penugasan reviu dan audit, serta memastikan komunikasi temuan berjalan jelas dan tepat waktu.",
    expertise: ["Reviu laporan keuangan", "Audit sektor jasa"],
  },
  {
    name: "Maya Anindita",
    role: "Manager, Konsultasi Keuangan",
    bio: "Mendampingi klien menyusun kebijakan akuntansi dan memperbaiki proses pelaporan keuangan bulanan.",
    expertise: ["Konsultasi keuangan", "Kebijakan akuntansi"],
  },
];

export const clients = [
  { name: "PT Karya Mandiri Sejahtera", sector: "Manufaktur" },
  { name: "CV Sumber Tirta Abadi", sector: "Distribusi" },
  { name: "PT Cakra Logistik Nusantara", sector: "Logistik" },
  { name: "Yayasan Cahaya Pendidikan", sector: "Pendidikan" },
  { name: "PT Mitra Agro Lestari", sector: "Agribisnis" },
  { name: "Koperasi Sejahtera Bersama", sector: "Koperasi" },
  { name: "PT Graha Properti Utama", sector: "Properti" },
  { name: "PT Digital Solusi Prima", sector: "Teknologi" },
];

export const testimonials: Testimonial[] = [
  {
    quote: "Tim PT PASTI menjelaskan setiap temuan dengan runtut, sehingga manajemen kami bisa langsung menindaklanjutinya tanpa menunggu laporan akhir.",
    name: "Hendra Kusuma",
    company: "Direktur Keuangan, PT Karya Mandiri Sejahtera",
  },
  {
    quote: "Jadwal dan ruang lingkup disepakati sejak awal dan dijalankan sesuai kesepakatan. Komunikasinya responsif selama proses audit.",
    name: "Sinta Maharani",
    company: "Ketua Pengurus, Koperasi Sejahtera Bersama",
  },
];

export const stats = [
  { value: "120+", label: "Klien terlayani" },
  { value: "350+", label: "Penugasan selesai" },
  { value: "25", label: "Tenaga profesional" },
  { value: "10+", label: "Tahun berpengalaman" },
];
