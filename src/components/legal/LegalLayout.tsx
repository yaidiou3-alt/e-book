import type { ReactNode } from "react";
import { Container } from "@/components/ui/Container";

interface LegalPageProps {
  title: string;
  intro?: string;
  updated?: string;
  children: ReactNode;
}

export function LegalPage({ title, intro, updated, children }: LegalPageProps) {
  return (
    <article className="py-24 sm:py-28">
      <Container>
        <div className="mx-auto max-w-2xl">
          <h1 className="text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">
            {title}
          </h1>
          {updated ? (
            <p className="mt-3 text-sm text-ink-faint">{updated}</p>
          ) : null}
          {intro ? (
            <p className="mt-6 text-lg leading-relaxed text-ink-muted">
              {intro}
            </p>
          ) : null}

          <div className="mt-12 space-y-10">{children}</div>
        </div>
      </Container>
    </article>
  );
}

export function LegalSection({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) {
  return (
    <section>
      <h2 className="text-xl font-bold text-ink">{title}</h2>
      <div className="mt-3 space-y-3 text-[0.95rem] leading-relaxed text-ink-muted">
        {children}
      </div>
    </section>
  );
}

/** Placeholder visuel discret pour les informations à compléter par l'éditeur du site. */
export function Placeholder({ children }: { children: ReactNode }) {
  return (
    <span className="rounded bg-accent/10 px-1.5 py-0.5 font-mono text-[0.85em] text-accent">
      {children}
    </span>
  );
}
