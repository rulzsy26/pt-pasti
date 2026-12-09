import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { showPlaceholders } from "@/config/site";
import { getContent } from "@/content";
import { getLatestInsights } from "@/lib/insights";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";

const dateFormat = new Intl.DateTimeFormat("id-ID", { dateStyle: "long" });

export async function LatestInsights() {
  const { insights: copy } = getContent().home;
  const posts = await getLatestInsights(3);
  if (posts.length === 0 && !showPlaceholders) return null;

  return (
    <section className="bg-mist py-20 sm:py-28" aria-labelledby="insights-title">
      <Container>
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <div id="insights-title">
            <SectionHeading title={copy.title} description={copy.description} />
          </div>
          <Link href="/wawasan" className="inline-flex items-center gap-2 font-semibold text-brand-600 hover:underline">
            {copy.allLabel}
            <ArrowRight className="size-4" aria-hidden />
          </Link>
        </div>

        {posts.length === 0 ? (
          <p className="mt-10 rounded-sm border border-dashed border-navy-300 p-8 text-center text-navy-700">
            {copy.emptyLabel}
          </p>
        ) : (
          <ul className="mt-10 grid gap-6 md:grid-cols-3">
            {posts.map((post) => (
              <li key={post.slug}>
                <article className="group flex h-full flex-col rounded-sm border border-navy-100 bg-white p-7 transition-shadow hover:shadow-md">
                  <p className="text-sm text-navy-700">
                    <span className="font-semibold text-gold-700">{post.category}</span>
                    {" · "}
                    <time dateTime={post.publishedAt}>{dateFormat.format(new Date(post.publishedAt))}</time>
                  </p>
                  <h3 className="mt-3 text-2xl leading-snug">
                    <Link href={`/wawasan/${post.slug}`} className="hover:text-brand-600">
                      {post.title}
                    </Link>
                  </h3>
                  <p className="mt-3 text-[0.95rem] text-navy-700">{post.excerpt}</p>
                </article>
              </li>
            ))}
          </ul>
        )}
      </Container>
    </section>
  );
}
