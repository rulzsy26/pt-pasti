import { Container } from "./Container";

export function PageHeader({ title, description }: { title: string; description?: string }) {
  return (
    <section className="on-dark ledger-lines bg-navy-900 py-16 text-white sm:py-20">
      <Container>
        <h1 className="max-w-3xl text-4xl leading-tight sm:text-5xl">{title}</h1>
        {description && <p className="mt-5 max-w-2xl text-lg text-navy-300">{description}</p>}
      </Container>
    </section>
  );
}
