import type { ReactNode } from "react";

export function DevNote({ children }: { children: ReactNode }) {
  if (process.env.NODE_ENV === "production") return null;

  return (
    <p className="rounded-lg border border-dashed border-orange-deep bg-orange-soft px-3 py-2 text-sm text-ink">
      Placeholder, replace before launch: {children}
    </p>
  );
}
