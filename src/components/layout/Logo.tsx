import Link from "next/link";
import { cn } from "@/lib/utils";

export function Logo({ light, className }: { light?: boolean; className?: string }) {
  return (
    <Link href="/" aria-label="PT PASTI, ke beranda" className={cn("inline-flex items-center gap-2.5", className)}>
      <span aria-hidden className="grid size-9 place-items-center rounded-sm bg-navy-900 ring-1 ring-gold-400/60">
        <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="#C5A46D" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
          <path d="M5 12.5 10 17.5 19 7" />
        </svg>
      </span>
      <span className={cn("font-serif text-2xl font-semibold tracking-tight", light ? "text-white" : "text-navy-900")}>
        PT PASTI
      </span>
    </Link>
  );
}
