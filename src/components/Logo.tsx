type MarkProps = { className?: string; tone?: "orange" | "ink" };

export function Mark({ className, tone = "orange" }: MarkProps) {
  const tile = tone === "orange" ? "#F26F21" : "#1B1B1B";
  const letter = tone === "orange" ? "#FFFFFF" : "#F26F21";
  const dot = tone === "orange" ? "#1B1B1B" : "#FFFFFF";

  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true" focusable="false">
      <rect width="64" height="64" rx="16" fill={tile} />
      <path
        fill={letter}
        fillRule="evenodd"
        d="M19 15h15a11.5 11.5 0 0 1 0 23H29v11H19V15Zm10 8v7h4.5a3.5 3.5 0 0 0 0-7H29Z"
      />
      <circle cx="43" cy="46" r="4.6" fill={dot} />
    </svg>
  );
}

type LogoProps = { tone?: "onLight" | "onDark"; size?: "sm" | "md" | "lg" };

const sizes = { sm: "text-[16px]", md: "text-[19px]", lg: "text-[26px]" };

export function Logo({ tone = "onLight", size = "md" }: LogoProps) {
  const dark = tone === "onDark";

  return (
    <span className={`inline-flex items-center gap-[0.55em] font-display font-extrabold leading-none ${sizes[size]}`}>
      <Mark className="size-[1.95em] shrink-0" />
      <span className={`tracking-[0.08em] ${dark ? "text-cream" : "text-ink"}`}>PROXY</span>
      <span
        className={`rounded-full px-[0.75em] py-[0.4em] text-[0.62em] tracking-[0.12em] ${
          dark ? "bg-orange text-ink" : "bg-ink text-cream"
        }`}
      >
        BDC
      </span>
    </span>
  );
}
