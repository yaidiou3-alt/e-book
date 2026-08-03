import type { ReactNode } from "react";

/** Petit repère typographique utilisé en tête de chaque section. */
export function SectionLabel({ children }: { children: ReactNode }) {
  return (
    <p className="text-xs font-semibold uppercase tracking-[0.22em] text-accent">
      {children}
    </p>
  );
}
