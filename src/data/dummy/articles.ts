import type { Article } from "../types";

// DUMMY: artikel contoh bersifat umum dan hanya untuk mengisi tampilan. Ganti dengan artikel resmi.
const mk = (n: number, slug: string, title: string, category: string, date: string, excerpt: string, body: string[]): Article => ({
  slug, title, category, excerpt, publishedAt: date, readingMinutes: 3 + (n % 3), body,
});

export const articles: Article[] = [
  mk(1, "mengenal-tahapan-audit-laporan-keuangan", "Mengenal tahapan audit laporan keuangan", "Audit", "2026-11-20",
    "Gambaran umum tahapan audit dari perencanaan hingga pelaporan.",
    ["Artikel contoh. Audit laporan keuangan umumnya dimulai dari perencanaan, yaitu memahami bisnis klien dan menilai risiko salah saji.", "Tahap berikutnya adalah pelaksanaan, ketika auditor mengumpulkan bukti dan menguji saldo serta transaksi. Hasilnya dituangkan dalam laporan auditor independen.", "Teks ini hanya placeholder dan akan diganti dengan artikel resmi PT PASTI."]),
  mk(2, "persiapan-dokumen-sebelum-audit", "Persiapan dokumen sebelum audit dimulai", "Audit", "2026-11-05",
    "Daftar umum dokumen yang membantu proses audit berjalan lebih lancar.",
    ["Artikel contoh. Persiapan dokumen yang rapi membantu mempersingkat waktu penugasan audit.", "Biasanya auditor membutuhkan catatan akuntansi, rekening koran, kontrak, dan dokumen pendukung transaksi.", "Teks ini hanya placeholder."]),
  mk(3, "pengendalian-internal-untuk-bisnis-berkembang", "Pengendalian internal untuk bisnis yang berkembang", "Audit", "2026-10-22",
    "Mengapa pengendalian internal perlu disesuaikan seiring pertumbuhan perusahaan.",
    ["Artikel contoh. Seiring bisnis tumbuh, risiko kesalahan dan kecurangan ikut meningkat.", "Pemisahan tugas, otorisasi bertingkat, dan rekonsiliasi rutin adalah contoh pengendalian dasar.", "Teks ini hanya placeholder."]),
  mk(4, "membaca-laporan-arus-kas", "Cara membaca laporan arus kas", "Akuntansi", "2026-10-08",
    "Memahami perbedaan arus kas operasi, investasi, dan pendanaan.",
    ["Artikel contoh. Laporan arus kas menunjukkan dari mana kas berasal dan ke mana kas digunakan.", "Kas dibagi menjadi aktivitas operasi, investasi, dan pendanaan.", "Teks ini hanya placeholder."]),
  mk(5, "rekonsiliasi-bank-yang-disiplin", "Pentingnya rekonsiliasi bank yang disiplin", "Akuntansi", "2026-09-24",
    "Rekonsiliasi rutin membantu mendeteksi selisih lebih awal.",
    ["Artikel contoh. Rekonsiliasi bank mencocokkan catatan perusahaan dengan data bank.", "Dilakukan rutin, selisih dapat ditelusuri selagi bukti masih mudah ditemukan.", "Teks ini hanya placeholder."]),
  mk(6, "memantau-perubahan-regulasi-pelaporan", "Memantau perubahan regulasi pelaporan keuangan", "Regulasi", "2026-09-10",
    "Langkah praktis agar perusahaan tidak tertinggal perubahan aturan.",
    ["Artikel contoh. Regulasi pelaporan dapat berubah, sehingga perusahaan perlu punya cara memantaunya.", "Menunjuk penanggung jawab dan berkonsultasi dengan profesional adalah langkah awal yang praktis.", "Teks ini hanya placeholder dan bukan nasihat hukum."]),
  mk(7, "menyusun-anggaran-tahunan", "Menyusun anggaran tahunan yang realistis", "Keuangan", "2026-08-27",
    "Prinsip dasar menyusun anggaran yang dapat dipantau.",
    ["Artikel contoh. Anggaran yang baik berangkat dari data historis dan asumsi yang jelas.", "Tinjau realisasi terhadap anggaran secara berkala.", "Teks ini hanya placeholder."]),
  mk(8, "kapan-perusahaan-butuh-reviu-laporan", "Kapan perusahaan membutuhkan reviu laporan keuangan", "Keuangan", "2026-08-13",
    "Membedakan kebutuhan reviu dan audit.",
    ["Artikel contoh. Reviu memberikan keyakinan terbatas, sedangkan audit memberikan keyakinan memadai.", "Kebutuhan pihak penerima laporan menentukan jenis penugasan yang tepat.", "Teks ini hanya placeholder."]),
  mk(9, "transparansi-laporan-untuk-pemangku-kepentingan", "Transparansi laporan bagi pemangku kepentingan", "Regulasi", "2026-07-30",
    "Laporan yang jelas membangun kepercayaan investor dan mitra.",
    ["Artikel contoh. Transparansi membantu pemangku kepentingan menilai kondisi perusahaan.", "Pengungkapan yang lengkap dan konsisten adalah kunci.", "Teks ini hanya placeholder."]),
];
