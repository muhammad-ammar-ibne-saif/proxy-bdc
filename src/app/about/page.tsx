import { CtaBand } from "@/components/CtaBand";
import { DevNote } from "@/components/DevNote";
import { PageHero } from "@/components/PageHero";
import { pageMeta } from "@/lib/seo";
import { site } from "@/lib/site";
import { h2, h3, lead, section } from "@/lib/ui";

export const metadata = pageMeta(
  "About Proxy BDC",
  "Proxy BDC is a remote business development center for car dealerships. Learn what we do, how we work and who is behind the company.",
  "/about",
);

const principles = [
  { title: "Honest reporting", body: "You see what was said and what happened. If something is not working, we tell you." },
  { title: "Inside your systems", body: "We work in your CRM, so nothing about your customers lives only with us." },
  { title: "In your voice", body: "Agents speak for your dealership using wording you have approved." },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        title="A remote follow-up team for car dealerships"
        intro="Proxy BDC takes over the calls, texts and appointment setting that dealerships struggle to keep up with."
      />

      <section className={`bg-cream ${section}`}>
        <div className="wrap grid gap-12 lg:grid-cols-[4fr_7fr] lg:gap-20">
          <h2 className={h2}>What we do</h2>
          <div className="space-y-5">
            <p className={lead}>
              Proxy BDC is an outsourced business development center. We handle a dealership&rsquo;s inbound and
              outbound lead follow-up, appointment setting and customer re-engagement remotely.
            </p>
            <p className={`${lead} text-stone`}>
              That means a dealership does not have to hire, train and manage its own BDC team. Your salespeople stay
              with customers on the floor while we make sure every lead gets a reply.
            </p>
          </div>
        </div>
      </section>

      <section className={`bg-paper ${section}`}>
        <div className="wrap">
          <h2 className={`${h2} max-w-2xl`}>How we work</h2>
          <div className="mt-12 grid gap-10 md:grid-cols-3 md:gap-8">
            {principles.map((p) => (
              <div key={p.title} className="border-t-2 border-ink pt-6">
                <h3 className={h3}>{p.title}</h3>
                <p className="mt-3 text-lg text-stone">{p.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className={`bg-cream ${section}`}>
        <div className="wrap">
          <h2 className={`${h2} max-w-2xl`}>Who is behind Proxy BDC</h2>
          {site.team.length > 0 ? (
            <ul className="mt-12 grid gap-10 md:grid-cols-2">
              {site.team.map((m) => (
                <li key={m.name} className="border-t border-ink/15 pt-6">
                  <p className="font-display text-2xl font-bold tracking-tightest">{m.name}</p>
                  <p className="mt-1 font-semibold text-orange-deep">{m.role}</p>
                  <p className="mt-3 max-w-md text-lg text-stone">{m.bio}</p>
                </li>
              ))}
            </ul>
          ) : (
            <div className="mt-8 max-w-xl">
              <DevNote>add founders and team members to site.team in src/lib/site.ts</DevNote>
            </div>
          )}
        </div>
      </section>

      <CtaBand title="Want to know more?" text="Book a call and ask us anything about how we work." />
    </>
  );
}
