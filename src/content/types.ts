export interface HomeContent {
  hero: {
    title: string;
    description: string;
    primaryCta: string;
    secondaryCta: string;
    ledgerTitle: string;
    ledgerSteps: { title: string; text: string }[];
  };
  services: {
    title: string;
    description: string;
    linkLabel: string;
    allLabel: string;
    items: { slug: string; title: string; text: string }[];
  };
  intro: { title: string; statement: string; paragraphs: string[]; linkLabel: string };
  why: { title: string; description: string; items: { title: string; text: string }[] };
  stats: { title: string };
  clients: { title: string; description: string };
  insights: { title: string; description: string; allLabel: string; emptyLabel: string };
  cta: { title: string; description: string; primary: string; whatsapp: string };
}
