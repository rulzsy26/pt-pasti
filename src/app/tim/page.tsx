import type { Metadata } from "next";
import { Avatar } from "@/components/ui/Avatar";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { Container } from "@/components/ui/Container";
import { PageHeader } from "@/components/ui/PageHeader";
import { team } from "@/data/dummy/team";

export const metadata: Metadata = {
  title: "Tim",
  description: "Kenali tim profesional PT PASTI di bidang audit dan keuangan.",
  alternates: { canonical: "/tim" },
};

export default function TeamPage() {
  return (
    <>
      <Breadcrumb items={[{ label: "Tim" }]} />
      <PageHeader title="Tim profesional kami" description="Orang-orang di balik setiap penugasan PT PASTI." />
      <section className="py-20">
        <Container>
          <ul className="mt-8 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {team.map((m) => (
              <li key={m.name}>
                <Avatar name={m.name} />
                <h2 className="mt-4 text-2xl">{m.name}</h2>
                <p className="font-semibold text-gold-700">{m.role}</p>
                <p className="mt-2 text-[0.95rem] text-navy-700">{m.bio}</p>
                <p className="mt-2 text-sm text-navy-700">Keahlian: {m.expertise.join(", ")}</p>
              </li>
            ))}
          </ul>
        </Container>
      </section>
    </>
  );
}
