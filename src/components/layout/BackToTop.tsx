"use client";

import { useEffect, useState } from "react";
import { ArrowUp } from "lucide-react";
import { siteConfig } from "@/config/site";

export function BackToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 700);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  if (!visible) return null;
  const offset = siteConfig.contact.whatsapp ? "bottom-24" : "bottom-5";

  return (
    <button
      type="button"
      aria-label="Kembali ke atas"
      onClick={() => {
        const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
      }}
      className={`fixed right-5 z-40 grid size-12 place-items-center rounded-full bg-navy-900 text-white shadow-lg ring-1 ring-gold-400/50 transition-colors hover:bg-navy-800 ${offset}`}
    >
      <ArrowUp className="size-5" aria-hidden />
    </button>
  );
}
