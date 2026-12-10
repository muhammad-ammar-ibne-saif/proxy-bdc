import Link from "next/link";
import { CtaBand } from "@/components/CtaBand";
import { PageHero } from "@/components/PageHero";
import { posts } from "@/lib/posts";
import { pageMeta } from "@/lib/seo";
import { section } from "@/lib/ui";

export const metadata = pageMeta(
  "BDC blog for dealerships",
  "Guides on lead follow-up, appointment setting and running a business development center for car dealerships.",
  "/blog",
);

function formatDate(iso: string) {
  return new Date(iso + "T00:00:00Z").toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "UTC",
  });
}

export default function BlogPage() {
  return (
    <>
      <PageHero title="Notes on dealership follow-up" intro="Practical guides on leads, appointments and running a BDC." />
      <section className={`bg-cream ${section}`}>
        <div className="wrap max-w-4xl">
          <ul className="border-t border-ink/15">
            {posts.map((p) => (
              <li key={p.slug} className="border-b border-ink/15">
                <Link href={"/blog/" + p.slug} className="group block py-9 md:px-4">
                  <time dateTime={p.date} className="text-sm text-stone">
                    {formatDate(p.date)}
                  </time>
                  <h2 className="mt-2 font-display text-2xl font-bold tracking-tightest transition-colors group-hover:text-orange-deep md:text-3xl">
                    {p.title}
                  </h2>
                  <p className="mt-3 max-w-2xl text-lg text-stone">{p.description}</p>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
