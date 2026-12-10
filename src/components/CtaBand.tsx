import { ButtonLink } from "./Button";
import { site } from "@/lib/site";
import { h2, lead } from "@/lib/ui";

type Props = { title?: string; text?: string };

export function CtaBand({
  title = "Tell us where your leads are getting stuck",
  text = "A short call is enough for us to see how we can help, and for you to decide if we are the right fit.",
}: Props) {
  return (
    <section className="relative overflow-hidden bg-ink text-cream">
      <div
        aria-hidden="true"
        className="absolute -left-16 -top-24 hidden size-72 rounded-full bg-orange lg:block"
      />
      <div className="wrap relative py-20 md:py-28">
        <div className="ml-auto max-w-2xl md:pl-16">
          <h2 className={h2}>{title}</h2>
          <p className={`${lead} mt-5 text-cream/75`}>{text}</p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <ButtonLink href="/contact">Book a call</ButtonLink>
            <ButtonLink href={"mailto:" + site.email} variant="outlineLight">
              {site.email}
            </ButtonLink>
          </div>
        </div>
      </div>
    </section>
  );
}
