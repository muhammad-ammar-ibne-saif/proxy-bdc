import Link from "next/link";
import { ButtonLink } from "./Button";
import { ContactForm } from "./ContactForm";
import { DevNote } from "./DevNote";
import { Faq } from "./Faq";
import { Steps } from "./Steps";
import { ArrowUpRight, Check, Mail, Phone } from "./icons";
import { benefits, clientLogos, faqs, promises, services, steps, testimonials } from "@/lib/content";
import { site, telHref } from "@/lib/site";
import { h2, h3, lead, section } from "@/lib/ui";

export function Problem() {
  return (
    <section className={`bg-cream ${section}`}>
      <div className="wrap grid gap-14 lg:grid-cols-2 lg:gap-20">
        <div>
          <h2 className={h2}>A lead that waits is a lead that shops around</h2>
          <p className={`${lead} mt-6 max-w-xl text-stone`}>
            People who fill in a form on your website are often asking several dealerships at once. The one that
            answers first has the best chance of getting the visit. Your salespeople are busy with customers on the
            floor, so online leads wait.
          </p>
          <p className={`${lead} mt-5 max-w-xl text-stone`}>
            The usual fix is to build your own BDC. That means a team to recruit, train and manage, before a single
            extra appointment is booked.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
          <div className="rounded-[24px] border border-ink/15 p-7">
            <h3 className={h3}>Building it yourself</h3>
            <ul className="mt-5 space-y-3 text-stone">
              {[
                "Recruit and interview callers",
                "Train them on scripts and your inventory",
                "Manage schedules, sick days and turnover",
                "Pay for desks, phones and software seats",
              ].map((t) => (
                <li key={t} className="flex gap-3">
                  <span aria-hidden="true" className="mt-2.5 h-0.5 w-3 shrink-0 bg-ink/40" />
                  {t}
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-[24px] bg-ink p-7 text-cream">
            <h3 className={h3}>With Proxy BDC</h3>
            <ul className="mt-5 space-y-3 text-cream/80">
              {[
                "We recruit, train and manage the agents",
                "Agents work inside your CRM",
                "You get a weekly report, not a new management task",
                "You pay for the service, not a payroll",
              ].map((t) => (
                <li key={t} className="flex gap-3">
                  <Check className="mt-1 size-4 shrink-0 text-orange" />
                  {t}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

export function ServiceRows() {
  return (
    <ul className="border-t border-ink/15">
      {services.map((s) => (
        <li key={s.slug} className="border-b border-ink/15">
          <Link
            href={"/services/" + s.slug}
            className="group flex items-center justify-between gap-6 py-8 transition-colors duration-300 hover:bg-ink hover:text-cream md:px-6 md:py-10"
          >
            <div className="grid flex-1 gap-3 md:grid-cols-2 md:items-center md:gap-10">
              <h3 className="font-display text-3xl font-bold tracking-tightest md:text-4xl">{s.title}</h3>
              <p className="max-w-md text-stone transition-colors group-hover:text-cream/80">{s.short}</p>
            </div>
            <span
              aria-hidden="true"
              className="flex size-12 shrink-0 items-center justify-center rounded-full border border-current transition-colors duration-300 group-hover:border-orange group-hover:bg-orange group-hover:text-ink"
            >
              <ArrowUpRight />
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}

export function ServicesOverview() {
  return (
    <section className={`bg-paper ${section}`}>
      <div className="wrap">
        <div className="mb-12 max-w-2xl">
          <h2 className={h2}>Three ways we help your dealership</h2>
          <p className={`${lead} mt-5 text-stone`}>
            Start with the one that matters most. You can add the others when you are ready.
          </p>
        </div>
        <ServiceRows />
      </div>
    </section>
  );
}

export function HowItWorks() {
  return (
    <section className={`bg-cream ${section}`}>
      <div className="wrap grid gap-14 lg:grid-cols-[5fr_7fr] lg:gap-20">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <h2 className={h2}>From first call to first appointment</h2>
          <p className={`${lead} mt-5 max-w-md text-stone`}>
            Setup is a conversation and some access, not a project. Here is how it goes.
          </p>
          <div className="mt-8">
            <ButtonLink href="/how-it-works" variant="outline">
              See the full process
            </ButtonLink>
          </div>
        </div>
        <Steps items={steps} />
      </div>
    </section>
  );
}

export function Why() {
  return (
    <section className={`bg-ink text-cream ${section}`}>
      <div className="wrap">
        <h2 className={`${h2} max-w-2xl`}>Follow-up without the overhead</h2>
        <div className="mt-14 grid gap-x-16 gap-y-12 md:grid-cols-2">
          {benefits.map((b) => (
            <div key={b.title} className="border-t border-cream/20 pt-7">
              <h3 className="font-display text-2xl font-bold tracking-tightest md:text-3xl">{b.title}</h3>
              <p className="mt-3 max-w-md text-lg leading-relaxed text-cream/70">{b.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Trust() {
  const details: { label: string; value: string }[] = [
    { label: "Business name", value: site.name },
    { label: "Registered details", value: site.registeredDetails },
    { label: "Email", value: site.email },
    { label: "Phone", value: site.phone },
    { label: "Address", value: site.address },
  ];

  return (
    <section className={`bg-cream ${section}`}>
      <div className="wrap">
        <h2 className={`${h2} max-w-2xl`}>What you can expect from us</h2>

        <div className="mt-14 grid gap-12 lg:grid-cols-[5fr_7fr] lg:gap-20">
          <div>
            <h3 className={h3}>Company details</h3>
            <dl className="mt-6 divide-y divide-ink/15 border-y border-ink/15">
              {details
                .filter((d) => d.value)
                .map((d) => (
                  <div key={d.label} className="grid grid-cols-[9rem_1fr] gap-4 py-4">
                    <dt className="text-stone">{d.label}</dt>
                    <dd className="font-semibold">
                      {d.label === "Email" ? (
                        <a href={"mailto:" + d.value} className="underline underline-offset-2">
                          {d.value}
                        </a>
                      ) : (
                        d.value
                      )}
                    </dd>
                  </div>
                ))}
            </dl>
            {(!site.registeredDetails || !site.phone) && (
              <div className="mt-4">
                <DevNote>registered details, phone and address in src/lib/site.ts</DevNote>
              </div>
            )}
          </div>

          <div>
            <h3 className={h3}>How we work with you</h3>
            <ul className="mt-6 grid gap-x-10 gap-y-8 sm:grid-cols-2">
              {promises.map((p) => (
                <li key={p.title} className="flex gap-4">
                  <span className="mt-1 flex size-7 shrink-0 items-center justify-center rounded-full bg-orange text-ink">
                    <Check className="size-4" />
                  </span>
                  <div>
                    <p className="font-display text-lg font-semibold">{p.title}</p>
                    <p className="mt-1 text-stone">{p.body}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {testimonials.length > 0 && (
          <div className="mt-20 grid gap-8 md:grid-cols-2">
            {testimonials.map((t) => (
              <figure key={t.name} className="border-t border-ink/15 pt-6">
                <blockquote className="font-display text-2xl font-semibold leading-snug tracking-tight">
                  &ldquo;{t.quote}&rdquo;
                </blockquote>
                <figcaption className="mt-4 text-stone">
                  {t.name}, {t.role}, {t.dealership}
                </figcaption>
              </figure>
            ))}
          </div>
        )}

        {clientLogos.length > 0 && (
          <ul className="mt-16 flex flex-wrap items-center gap-x-12 gap-y-6">
            {clientLogos.map((l) => (
              <li key={l.name}>
                <img src={l.src} alt={l.name} className="h-8 w-auto opacity-70 grayscale" />
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}

export function FaqPreview() {
  return (
    <section className={`bg-paper ${section}`}>
      <div className="wrap grid gap-12 lg:grid-cols-[4fr_7fr] lg:gap-20">
        <div>
          <h2 className={h2}>Questions dealers ask first</h2>
          <div className="mt-8">
            <ButtonLink href="/faq" variant="outline">
              See all questions
            </ButtonLink>
          </div>
        </div>
        <Faq items={faqs.slice(0, 4)} />
      </div>
    </section>
  );
}

export function FinalCta() {
  return (
    <section id="contact" className={`relative overflow-hidden bg-ink text-cream ${section}`}>
      <div
        aria-hidden="true"
        className="absolute -left-24 bottom-0 size-72 translate-y-1/3 rounded-full bg-orange lg:size-[26rem]"
      />
      <div className="wrap relative grid gap-12 lg:grid-cols-[5fr_6fr] lg:items-start lg:gap-20">
        <div className="lg:pt-6">
          <h2 className={h2}>Tell us about your dealership</h2>
          <p className={`${lead} mt-5 max-w-md text-cream/75`}>
            Share a few details and we will get in touch to arrange a call. Prefer to book a time yourself? Use our
            calendar.
          </p>
          <ul className="mt-9 space-y-4">
            <li>
              <a href={"mailto:" + site.email} className="inline-flex items-center gap-3 font-semibold hover:text-orange">
                <Mail className="size-5 text-orange" />
                {site.email}
              </a>
            </li>
            {site.phone && (
              <li>
                <a href={telHref(site.phone)} className="inline-flex items-center gap-3 font-semibold hover:text-orange">
                  <Phone className="size-5 text-orange" />
                  {site.phone}
                </a>
              </li>
            )}
          </ul>
          <div className="mt-9">
            <ButtonLink href="/contact" variant="outlineLight">
              Open the scheduler
            </ButtonLink>
          </div>
        </div>
        <ContactForm idPrefix="home" />
      </div>
    </section>
  );
}
