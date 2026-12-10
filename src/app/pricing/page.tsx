import { ButtonLink } from "@/components/Button";
import { CtaBand } from "@/components/CtaBand";
import { PageHero } from "@/components/PageHero";
import { Check } from "@/components/icons";
import { pageMeta } from "@/lib/seo";
import { h2, h3, lead, section } from "@/lib/ui";

export const metadata = pageMeta(
  "Get a quote for BDC outsourcing",
  "Proxy BDC pricing is based on your locations, lead volume and the services you choose. Request a quote after a short discovery call.",
  "/pricing",
);

const factors = [
  { title: "Locations", body: "How many stores we cover, and whether each has its own inventory and hours." },
  { title: "Lead volume", body: "How many leads and calls arrive each month across your sources." },
  { title: "Services", body: "Sales follow-up, service appointments, outbound campaigns, or a mix." },
];

const included = [
  "Trained agents assigned to your account",
  "Work logged in your CRM",
  "Scripts written with you and approved by you",
  "A weekly report",
  "A named contact on our side",
  "No hiring or training on your end",
];

export default function PricingPage() {
  return (
    <>
      <PageHero
        title="Pricing built around your dealership"
        intro="We do not publish a rate card because no two stores have the same leads, hours or goals. You get a clear written quote after a short call."
      >
        <ButtonLink href="/contact">Get a quote</ButtonLink>
      </PageHero>

      <section className={`bg-cream ${section}`}>
        <div className="wrap">
          <h2 className={`${h2} max-w-2xl`}>Three things set your price</h2>
          <div className="mt-12 grid gap-10 md:grid-cols-3 md:gap-8">
            {factors.map((f) => (
              <div key={f.title} className="border-t-2 border-ink pt-6">
                <h3 className={h3}>{f.title}</h3>
                <p className="mt-3 text-lg text-stone">{f.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className={`bg-paper ${section}`}>
        <div className="wrap grid gap-12 lg:grid-cols-[5fr_7fr] lg:gap-20">
          <div>
            <h2 className={h2}>Included in every plan</h2>
            <p className={`${lead} mt-5 max-w-md text-stone`}>The basics are never an add-on.</p>
          </div>
          <ul className="grid gap-x-10 gap-y-5 sm:grid-cols-2">
            {included.map((i) => (
              <li key={i} className="flex gap-3 border-t border-ink/15 pt-4 text-lg">
                <Check className="mt-1 size-5 shrink-0 text-orange-deep" />
                {i}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className={`bg-cream ${section}`}>
        <div className="wrap max-w-3xl">
          <h2 className={h2}>How quoting works</h2>
          <ol className="mt-10 space-y-8">
            {[
              ["Short call", "We ask about your leads, your stores and what you want to change."],
              ["Written quote", "You receive a quote that spells out what is covered and what it costs."],
              ["You decide", "Read it, ask questions, and start when you are ready."],
            ].map(([t, b], i) => (
              <li key={t} className="flex gap-5">
                <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-ink font-display font-bold text-cream">
                  {i + 1}
                </span>
                <div>
                  <h3 className={h3}>{t}</h3>
                  <p className="mt-1 text-lg text-stone">{b}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <CtaBand title="Ready for a number?" text="Book a short call and we will put a quote together for your dealership." />
    </>
  );
}
