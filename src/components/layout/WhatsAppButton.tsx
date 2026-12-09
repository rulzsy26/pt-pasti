import { MessageCircle } from "lucide-react";
import { siteConfig } from "@/config/site";
import { whatsappLink } from "@/lib/utils";

export function WhatsAppButton() {
  const number = siteConfig.contact.whatsapp;
  if (!number) return null;
  return (
    <a
      href={whatsappLink(number, "Halo PT PASTI, saya ingin berkonsultasi mengenai layanan audit.")}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Hubungi PT PASTI melalui WhatsApp"
      className="fixed bottom-5 right-5 z-40 grid size-14 place-items-center rounded-full bg-[#1FA855] text-white shadow-lg transition-transform hover:scale-105"
    >
      <MessageCircle className="size-7" aria-hidden />
    </a>
  );
}
