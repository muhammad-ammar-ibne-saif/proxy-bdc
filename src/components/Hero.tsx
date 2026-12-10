import { Fragment } from "react";
import { ButtonLink } from "./Button";
import { LeadFeed } from "./LeadFeed";
import { Check } from "./icons";
import { h1, lead } from "@/lib/ui";

const headline = "We follow up on every lead so your sales team can sell";

const points = ["Works inside your CRM", "Weekly reports", "One named contact"];

export function Hero() {
  const words = headline.split(" ");

  return (
    <section className="relative overflow-hidden bg-ink text-cream">
      <div className="wrap grid gap-16 pb-20 pt-12 md:pt-16 lg:grid-cols-[1.12fr_0.88fr] lg:items-center lg:gap-12 lg:pb-28 lg:pt-24">
        <div>
          <h1 className={h1}>
            {words.map((w, i) => (
              <Fragment key={i}>
                <span className="inline-block overflow-hidden pb-[0.1em] align-bottom">
                  <span className="inline-block animate-wordUp" style={{ animationDelay: 0.1 + i * 0.05 + "s" }}>
                    {w}
                  </span>
                </span>
                {i < words.length - 1 ? " " : null}
              </Fragment>
            ))}
            <span
              aria-hidden="true"
              className="ml-[0.06em] inline-block size-[0.17em] animate-dotPop rounded-full bg-orange align-baseline"
              style={{ animationDelay: 0.1 + words.length * 0.05 + 0.35 + "s" }}
            />
          </h1>

          <p
            className={`${lead} mt-7 max-w-xl animate-fadeIn text-cream/75`}
            style={{ animationDelay: "0.9s" }}
          >
            Proxy BDC is a remote follow-up team for car dealerships. We call, text and book the appointment, so no
            lead is left waiting.
          </p>

          <div className="mt-9 flex animate-fadeIn flex-col gap-3 sm:flex-row" style={{ animationDelay: "1.05s" }}>
            <ButtonLink href="/contact">Book a call</ButtonLink>
            <ButtonLink href="/services" variant="outlineLight">
              See services
            </ButtonLink>
          </div>

          <ul
            className="mt-10 flex animate-fadeIn flex-col gap-3 text-[15px] text-cream/70 sm:flex-row sm:gap-7"
            style={{ animationDelay: "1.2s" }}
          >
            {points.map((p) => (
              <li key={p} className="flex items-center gap-2">
                <Check className="size-4 text-orange" />
                {p}
              </li>
            ))}
          </ul>
        </div>

        <div className="animate-fadeIn" style={{ animationDelay: "0.6s" }}>
          <LeadFeed />
        </div>
      </div>
    </section>
  );
}
