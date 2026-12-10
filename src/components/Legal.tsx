import type { ReactNode } from "react";
import { DevNote } from "./DevNote";
import { PageHero } from "./PageHero";
import { section } from "@/lib/ui";

type Props = { title: string; updated: string; children: ReactNode };

export function Legal({ title, updated, children }: Props) {
  return (
    <>
      <PageHero title={title} intro={"Last updated " + updated} />
      <section className={`bg-cream ${section}`}>
        <div className="wrap max-w-2xl">
          <div className="mb-10">
            <DevNote>this is a general template. Have a lawyer review it against your registered company and jurisdiction.</DevNote>
          </div>
          <div className="space-y-5 text-lg leading-relaxed text-ink/85 [&_a]:font-semibold [&_a]:underline [&_a]:underline-offset-2 [&_h2]:mt-12 [&_h2]:font-display [&_h2]:text-2xl [&_h2]:font-bold [&_h2]:tracking-tightest [&_h2]:text-ink [&_ul]:list-disc [&_ul]:space-y-2 [&_ul]:pl-6">
            {children}
          </div>
        </div>
      </section>
    </>
  );
}
