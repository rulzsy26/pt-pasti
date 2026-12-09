
import { showPlaceholders } from "@/config/site";
import { getContent } from "@/content";
import { stats } from "@/lib/home-data";
import { Container } from "@/components/ui/Container";
import { DummyNote } from "@/components/ui/DummyNote";
import { CountUp } from "@/components/ui/CountUp";

export function Stats() {
  const { stats: copy } = getContent().home;

  if (stats.length === 0) {
    if (!showPlaceholders) return null;

    return (
      <section className="py-12">
        <Container>
          <p className="rounded-sm border border-dashed border-navy-300 p-6 text-center text-sm text-navy-700">
            Placeholder statistik. Isi{" "}
            <code>src/lib/home-data.ts</code> setelah PT PASTI
            menyediakan data yang dapat diverifikasi.
          </p>
        </Container>
      </section>
    );
  }

  return (
    <section
      className="border-b border-navy-100 py-16"
      aria-label={copy.title}
    >
      <Container>
        <dl className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((s) => {
            const value = String(s.value);
            const number = Number.parseInt(value, 10);
            const suffix = value.replace(/^[\d,.]+/, "");

            return (
              <div key={s.label}>
                <dd className="font-serif text-5xl font-semibold text-navy-900">
                  <CountUp end={number} suffix={suffix} />
                </dd>
                <dt className="mt-1 text-navy-700">
                  {s.label}
                </dt>
              </div>
            );
          })}
        </dl>

        <div className="mt-6">
          </div>
      </Container>
    </section>
  );
}
