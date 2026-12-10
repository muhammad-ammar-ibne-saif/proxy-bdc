import { CtaBand } from "@/components/CtaBand";
import { PageHero } from "@/components/PageHero";
import { Steps } from "@/components/Steps";
import { Check } from "@/components/icons";
import { steps } from "@/lib/content";
import { pageMeta } from "@/lib/seo";
import { h2, h3, section } from "@/lib/ui";

export const metadata = pageMeta(
  "How outsourced BDC works",
  "How Proxy BDC gets started: a discovery call, CRM access, agents following up on your leads and a report every week.",
  "/how-it-works",
);

const needs = [
  "Access to your CRM and lead sources",
  "Your store hours and appointment rules",
  "Approval of the scripts and texts agents will use",
  "A person on your side who can answer questions",
];

const gets = [
  "Calls, texts and emails logged in your CRM",
  "Appointments placed on your calendar",
  "A weekly report on leads worked and visits booked",
  "A named contact who knows your account",
];

export default function HowItWorksPage() {
  return (
    <>
      <PageHero
        title="How Proxy BDC works"
        intro="Getting started is a conversation and some access. There is no hiring, no training and no new software for your team to learn."
      />

      <section className={`bg-cream ${section}`}>
        <div className="wrap max-w-4xl">
          <Steps items={steps} />
        </div>
      </section>

      <section className={`bg-paper ${section}`}>
        <div className="wrap grid gap-14 md:grid-cols-2 md:gap-20">
          <div>
            <h2 className={h2}>What we need from you</h2>
            <ul className="mt-8 space-y-4">
              {needs.map((n) => (
                <li key={n} className="flex gap-3 border-t border-ink/15 pt-4 text-lg">
                  <Check className="mt-1 size-5 shrink-0 text-orange-deep" />
                  {n}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className={h2}>What you get</h2>
            <ul className="mt-8 space-y-4">
              {gets.map((n) => (
                <li key={n} className="flex gap-3 border-t border-ink/15 pt-4 text-lg">
                  <Check className="mt-1 size-5 shrink-0 text-orange-deep" />
                  {n}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className={`bg-cream ${section}`}>
        <div className="wrap max-w-3xl">
          <h2 className={h2}>You stay in control</h2>
          <p className="mt-6 text-lg leading-relaxed text-stone">
            Agents use wording you have approved and work inside the systems you already own. Every conversation is
            recorded in your CRM, so you can read what was said at any time.
          </p>
          <h3 className={`${h3} mt-10`}>Changes are easy</h3>
          <p className="mt-3 text-lg leading-relaxed text-stone">
            New offer, new store hours, a different way of handling trade-ins? Tell your contact and the scripts are
            updated.
          </p>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
