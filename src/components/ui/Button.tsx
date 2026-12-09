import Link from "next/link";
import { cn } from "@/lib/utils";

type Variant = "gold" | "navy" | "outline" | "outlineLight";

const variants: Record<Variant, string> = {
  gold: "bg-gold-400 text-navy-950 hover:bg-[#d3b57f]",
  navy: "bg-navy-900 text-white hover:bg-navy-800",
  outline: "border border-navy-900/25 text-navy-900 hover:border-navy-900 hover:bg-navy-900/5",
  outlineLight: "border border-white/30 text-white hover:border-white hover:bg-white/10",
};

interface ButtonProps {
  href: string;
  variant?: Variant;
  external?: boolean;
  className?: string;
  children: React.ReactNode;
}

export function Button({ href, variant = "navy", external, className, children }: ButtonProps) {
  const classes = cn(
    "inline-flex min-h-12 items-center justify-center gap-2 rounded-sm px-6 text-[0.95rem] font-semibold transition-colors duration-200",
    variants[variant],
    className,
  );
  if (external) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={classes}>
        {children}
      </a>
    );
  }
  return (
    <Link href={href} className={classes}>
      {children}
    </Link>
  );
}
