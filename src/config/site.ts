/**
 * Sumber tunggal data perusahaan.
 * Nilai kosong ("") = belum disediakan oleh PT PASTI. Komponen akan menyembunyikannya
 * di production, dan menampilkan penanda "Belum diisi" hanya saat development.
 */
export const siteConfig = {
  name: "PT PASTI",
  legalName: "", // TODO: nama badan hukum lengkap sesuai akta
  tagline: "Audit keuangan yang teliti dan dapat dipertanggungjawabkan",
  description:
    "PT PASTI menyediakan jasa audit keuangan bagi perusahaan yang membutuhkan laporan keuangan yang akurat, transparan, dan dapat dipertanggungjawabkan.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  defaultLocale: "id" as const,
  // DUMMY: seluruh nilai kontak di bawah adalah contoh. Ganti dengan data resmi PT PASTI.
  contact: {
    email: "info@ptpasti.example",
    phone: "+62 21 0000 0000",
    whatsapp: "6280000000000", // format internasional tanpa +
    address: "Jl. Contoh Raya No. 00, Jakarta 00000",
    mapsEmbedUrl: "", // URL embed Google Maps; kosong = tampilkan placeholder
    officeHours: "Senin–Jumat, 08.30–17.00 WIB",
  },
  social: {
    linkedin: "", // TODO
    instagram: "", // TODO
  },
};

export const showPlaceholders = process.env.NODE_ENV !== "production";

export const dummyMode = showPlaceholders;
export function absoluteUrl(path = "/") {
  return new URL(path, siteConfig.url).toString();
}
