export interface NavItem {
  label: string;
  href: string;
}

export const mainNav: NavItem[] = [
  { label: "Beranda", href: "/" },
  { label: "Tentang Kami", href: "/tentang-kami" },
  { label: "Layanan", href: "/layanan" },
  { label: "Tim", href: "/tim" },
  { label: "Klien", href: "/klien" },
  { label: "Wawasan", href: "/wawasan" },
];

export const contactNav: NavItem = { label: "Hubungi Kami", href: "/kontak" };
