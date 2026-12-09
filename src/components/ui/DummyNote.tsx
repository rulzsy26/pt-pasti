import { dummyMode } from "@/config/site";

/** Penanda konten contoh. Otomatis hilang saat dummyMode = false. */
export function DummyNote({ children = "Konten pada bagian ini adalah contoh dan akan diganti dengan data resmi PT PASTI." }: { children?: string }) {
  if (!dummyMode) return null;
  return (
    <p className="rounded-sm border border-dashed border-gold-700/50 bg-gold-400/10 px-4 py-2.5 text-sm text-gold-700">
      {children}
    </p>
  );
}
