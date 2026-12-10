import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CtaBand } from "@/components/CtaBand";
import { JsonLd } from "@/components/JsonLd";
import { PageHero } from "@/components/PageHero";
import { posts } from "@/lib/posts";
import { pageMeta } from "@/lib/seo";
import { site } from "@/lib/site";
import { h2, section } from "@/lib/ui";

type Params = { params: { slug: string } };

export function generateStaticParams() {
  return posts.map((p) => ({ slug: p.slug }));
}

export function generateMetadata({ params }: Params): Metadata {
  const p = posts.find((x) => x.slug === params.slug);
  if (!p) return {};
  return pageMeta(p.title, p.description, "/blog/" + p.slug);
}

export default function PostPage({ params }: Params) {
  const p = posts.find((x) => x.slug === params.slug);
  if (!p) notFound();

  const schema = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: p.title,
    description: p.description,
    datePublished: p.date,
    mainEntityOfPage: site.url + "/blog/" + p.slug,
    author: { "@id": site.url + "/#organization" },
    publisher: { "@id": site.url + "/#organization" },
  };

  return (
    <>
      <PageHero title={p.title} back={{ href: "/blog", label: "All posts" }} />
      <article className={`bg-cream ${section}`}>
        <div className="wrap max-w-2xl">
          {p.blocks.map((b, i) =>
            b.type === "h2" ? (
              <h2 key={i} className={`${h2} mb-5 mt-14 text-[clamp(1.6rem,3.5vw,2.2rem)]`}>
                {b.text}
              </h2>
            ) : (
              <p key={i} className="mt-5 text-lg leading-[1.75] text-ink/85">
                {b.text}
              </p>
            ),
          )}
        </div>
      </article>
      <CtaBand />
      <JsonLd data={schema} />
    </>
  );
}
