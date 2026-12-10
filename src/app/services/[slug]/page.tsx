import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CtaBand } from "@/components/CtaBand";
import { PageHero } from "@/components/PageHero";
import { JsonLd } from "@/components/JsonLd";
import { Check } from "@/components/icons";
import { services } from "@/lib/content";
import { pageMeta } from "@/lib/seo";
import { site } from "@/lib/site";
import { h2, h3, lead, section } from "@/lib/ui";

type Params = { params: { slug: string } };

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export function generateMetadata({ params }: Params): Metadata {
  const s = services.find((x) => x.slug === params.slug);
  if (!s) return {};
  return pageMeta(s.metaTitle, s.metaDescription, "/services/" + s.slug);
}

export default function ServicePage({ params }: Params) {
  const s = services.find((x) => x.slug === params.slug);
  if (!s) notFound();

  const others = services.filter((x) => x.slug !== s.slug);

  const schema = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: s.title,
    description: s.metaDescription,
    url: site.url + "/services/" + s.slug,
    provider: { "@id": site.url + "/#organization" },
    serviceType: "Business development center outsourcing",
  };

  return (
    <>
      <PageHero title={s.headline} intro={s.intro} back={{ href: "/services", label: "All services" }} />

      <section className={`bg-cream ${section}`}>
        <div className="wrap grid gap-12 lg:grid-cols-[4fr_7fr] lg:gap-20">
          <h2 className={h2}>What we handle for you</h2>
          <ul className="grid gap-x-10 gap-y-7 sm:grid-cols-2">
            {s.handles.map((h) => (
              <li key={h} className="flex gap-4 border-t border-ink/15 pt-5">
                <span className="mt-0.5 flex size-7 shrink-0 items-center justify-center rounded-full bg-orange text-ink">
                  <Check className="size-4" />
                </span>
                <span className="text-lg leading-snug">{h}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className={`bg-paper ${section}`}>
        <div className="wrap">
          <h2 className={`${h2} max-w-2xl`}>How it runs day to day</h2>
          <ol className="mt-12 grid gap-10 md:grid-cols-4 md:gap-6">
            {s.flow.map((f, i) => (
              <li key={f.title} className="relative md:pr-4">
                <div className="flex items-center gap-4">
                  <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-ink font-display font-bold text-cream">
                    {i + 1}
                  </span>
                  {i < s.flow.length - 1 && <span aria-hidden="true" className="hidden h-px flex-1 bg-ink/20 md:block" />}
                </div>
                <h3 className={`${h3} mt-5`}>{f.title}</h3>
                <p className="mt-2 text-stone">{f.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className={`bg-cream ${section}`}>
        <div className="wrap grid gap-10 lg:grid-cols-[4fr_7fr] lg:gap-20">
          <h2 className={h2}>Who it suits</h2>
          <div>
            <p className={`${lead} max-w-xl`}>{s.goodFor}</p>
            <ul className="mt-10 grid gap-4 sm:grid-cols-2">
              {others.map((o) => (
                <li key={o.slug}>
                  <Link
                    href={"/services/" + o.slug}
                    className="block rounded-2xl border border-ink/15 p-5 transition-colors hover:border-ink hover:bg-ink hover:text-cream"
                  >
                    <p className="font-display text-lg font-semibold">{o.title}</p>
                    <p className="mt-1 text-sm opacity-75">{o.short}</p>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <CtaBand />
      <JsonLd data={schema} />
    </>
  );
}
