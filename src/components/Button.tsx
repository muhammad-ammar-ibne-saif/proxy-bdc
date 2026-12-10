import Link from "next/link";
import type { ReactNode } from "react";

type Variant = "primary" | "outline" | "outlineLight";
type Size = "md" | "sm";

export function buttonClass(variant: Variant = "primary", size: Size = "md", extra = "") {
  const sizing = size === "sm" ? "h-10 px-5 text-sm" : "h-12 px-6 text-[15px]";
  const tone = {
    primary: "bg-orange text-ink hover:bg-orange-deep hover:text-white",
    outline: "border border-ink text-ink hover:bg-ink hover:text-cream",
    outlineLight: "border border-cream/40 text-cream hover:bg-cream hover:text-ink",
  }[variant];

  return `group inline-flex items-center justify-center gap-3 rounded-full font-semibold transition-colors duration-200 disabled:cursor-not-allowed disabled:opacity-60 ${sizing} ${tone} ${extra}`;
}

type ButtonLinkProps = {
  href: string;
  children: ReactNode;
  variant?: Variant;
  size?: Size;
  className?: string;
};

export function ButtonLink({ href, children, variant = "primary", size = "md", className = "" }: ButtonLinkProps) {
  const cls = buttonClass(variant, size, className);
  const dot = (
    <span
      aria-hidden="true"
      className="size-2 rounded-full bg-current transition-transform duration-300 group-hover:translate-x-1"
    />
  );
  const external = /^(mailto:|tel:|https?:)/.test(href);

  if (external) {
    return (
      <a href={href} className={cls}>
        {children}
        {dot}
      </a>
    );
  }

  return (
    <Link href={href} className={cls}>
      {children}
      {dot}
    </Link>
  );
}
