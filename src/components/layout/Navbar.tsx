"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import { Menu, X } from "lucide-react";
import { contactNav, mainNav } from "@/config/navigation";
import { cn } from "@/lib/utils";
import { Container } from "@/components/ui/Container";
import { Logo } from "./Logo";

export function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));

  return (
    <header
      className={cn(
        "sticky top-0 z-50 border-b bg-white/95 backdrop-blur transition-shadow duration-200",
        scrolled ? "border-navy-100 shadow-[0_6px_20px_-12px_rgb(16_42_67/0.35)]" : "border-transparent",
      )}
    >
      <Container className="flex h-[72px] items-center justify-between">
        <Logo />

        <nav aria-label="Navigasi utama" className="hidden items-center gap-1 lg:flex">
          {mainNav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              aria-current={isActive(item.href) ? "page" : undefined}
              className={cn(
                "relative px-3 py-2 text-[0.95rem] font-medium transition-colors",
                isActive(item.href) ? "text-navy-900" : "text-navy-700 hover:text-navy-900",
              )}
            >
              {item.label}
              {isActive(item.href) && (
                <span className="absolute inset-x-3 -bottom-0.5 h-0.5 bg-gold-400" aria-hidden />
              )}
            </Link>
          ))}
          <Link
            href={contactNav.href}
            className="ml-3 inline-flex min-h-11 items-center rounded-sm bg-navy-900 px-5 text-[0.95rem] font-semibold text-white transition-colors hover:bg-navy-800"
          >
            {contactNav.label}
          </Link>
        </nav>

        <button
          type="button"
          className="grid size-11 place-items-center rounded-sm text-navy-900 hover:bg-mist lg:hidden"
          aria-label={open ? "Tutup menu" : "Buka menu"}
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X className="size-6" /> : <Menu className="size-6" />}
        </button>
      </Container>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            className="absolute inset-x-0 top-full h-[calc(100dvh-72px)] overflow-y-auto border-t border-navy-100 bg-white lg:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
          >
            <Container className="py-4">
              <nav aria-label="Navigasi seluler" className="flex flex-col">
                {mainNav.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setOpen(false)}
                    aria-current={isActive(item.href) ? "page" : undefined}
                    className={cn(
                      "border-b border-navy-100 py-4 font-serif text-2xl",
                      isActive(item.href) ? "text-navy-900" : "text-navy-700",
                    )}
                  >
                    {item.label}
                  </Link>
                ))}
                <Link
                  href={contactNav.href}
                  onClick={() => setOpen(false)}
                  className="mt-6 inline-flex min-h-12 items-center justify-center rounded-sm bg-navy-900 font-semibold text-white"
                >
                  {contactNav.label}
                </Link>
              </nav>
            </Container>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
