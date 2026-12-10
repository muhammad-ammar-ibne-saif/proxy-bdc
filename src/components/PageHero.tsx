import Link from "next/link";
import type { ReactNode } from "react";
import { h1, lead } from "@/lib/ui";

type Props = {
  title: string;
  intro?: string;
  back?: { href: string; label: string };
  children?: ReactNode;
};

export function PageHero({ title, intro, back, children }: Props) {
  return (
    <section className="relative overflow-hidden bg-ink text-cream">
      <div
        aria-hidden="true"
        className="absolute -bottom-32 -right-28 hidden size-[420px] rounded-full bg-orange lg:block"
      />
      <div className="wrap relative py-16 md:py-24">
        {back && (
          <Link href={back.href} className="mb-8 inline-flex items-center gap-2 text-sm font-medium text-cream/70 hover:text-cream">
            <span aria-hidden="true" className="size-1.5 rounded-full bg-orange" />
            {back.label}
          </Link>
        )}
        <h1 className={`${h1} max-w-3xl`}>{title}</h1>
        {intro && <p className={`${lead} mt-6 max-w-2xl text-cream/75`}>{intro}</p>}
        {children && <div className="mt-9">{children}</div>}
      </div>
    </section>
  );
}
