import { ContactForm } from "@/components/ContactForm";
import { DevNote } from "@/components/DevNote";
import { PageHero } from "@/components/PageHero";
import { Scheduler } from "@/components/Scheduler";
import { Mail, Phone } from "@/components/icons";
import { pageMeta } from "@/lib/seo";
import { site, telHref } from "@/lib/site";
import { h2, section } from "@/lib/ui";

export const metadata = pageMeta(
  "Book a call",
  "Book a call with Proxy BDC or send us your details. We will talk through your leads and how outsourced BDC could work for your dealership.",
  "/contact",
);

export default function ContactPage() {
  return (
    <>
      <PageHero
        title="Book a call"
        intro="Pick a time on our calendar, or send your details and we will email you to arrange one."
      />

      <section className={`bg-cream ${section}`}>
        <div className="wrap grid gap-14 lg:grid-cols-2 lg:gap-16">
          <div>
            <h2 className={`${h2} mb-8`}>Send your details</h2>
            <div className="rounded-[28px] bg-ink p-1.5">
              <ContactForm idPrefix="contact" />
            </div>
          </div>

          <div>
            <h2 className={`${h2} mb-8`}>Or pick a time</h2>
            <Scheduler />
            <ul className="mt-10 space-y-4">
              <li>
                <a href={"mailto:" + site.email} className="inline-flex items-center gap-3 text-lg font-semibold hover:text-orange-deep">
                  <Mail className="size-5 text-orange-deep" />
                  {site.email}
                </a>
              </li>
              {site.phone ? (
                <li>
                  <a href={telHref(site.phone)} className="inline-flex items-center gap-3 text-lg font-semibold hover:text-orange-deep">
                    <Phone className="size-5 text-orange-deep" />
                    {site.phone}
                  </a>
                </li>
              ) : (
                <li>
                  <DevNote>phone number in src/lib/site.ts</DevNote>
                </li>
              )}
            </ul>
          </div>
        </div>
      </section>
    </>
  );
}
