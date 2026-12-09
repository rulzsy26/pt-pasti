import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { Container } from "./Container";

export interface Crumb {
  label: string;
  href?: string;
}

export function Breadcrumb({ items }: { items: Crumb[] }) {
  const all: Crumb[] = [{ label: "Beranda", href: "/" }, ...items];
  return (
    <nav aria-label="Breadcrumb" className="border-b border-navy-100 bg-mist">
      <Container>
        <ol className="flex flex-wrap items-center gap-1 py-3 text-sm text-navy-700">
          {all.map((item, i) => {
            const last = i === all.length - 1;
            return (
              <li key={item.label} className="flex items-center gap-1">
                {item.href && !last ? (
                  <Link href={item.href} className="hover:text-brand-600 hover:underline">
                    {item.label}
                  </Link>
                ) : (
                  <span aria-current={last ? "page" : undefined} className={last ? "font-medium text-navy-900" : ""}>
                    {item.label}
                  </span>
                )}
                {!last && <ChevronRight className="size-4 text-navy-300" aria-hidden />}
              </li>
            );
          })}
        </ol>
      </Container>
    </nav>
  );
}
