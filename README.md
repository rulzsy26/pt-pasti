# PT PASTI – Company Profile

Next.js (App Router) · TypeScript · Tailwind CSS v4 · Motion · Lucide · React Hook Form + Zod · Resend

## Menjalankan
```bash
npm install
cp .env.example .env.local   # isi nilainya
npm run dev
```

## Struktur
- `src/config/` data perusahaan (`site.ts`) dan navigasi. **Isi placeholder di `site.ts` terlebih dahulu.**
- `src/content/id/` seluruh teks bahasa Indonesia. Untuk bahasa Inggris, tambahkan `src/content/en/` lalu daftarkan di `src/content/index.ts`.
- `src/lib/` data layer (`insights.ts`, `home-data.ts`) dan skema Zod. Ganti isinya dengan query Sanity tanpa mengubah UI.
- `src/components/{ui,layout,home,seo}` komponen reusable.
- `src/app/` rute, metadata, sitemap, robots, OG image, API kontak.

## Aturan data
Statistik, logo klien, dan artikel sengaja kosong. Section terkait tampil sebagai placeholder saat development dan tersembunyi di production sampai data diisi.
