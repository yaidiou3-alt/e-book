import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";

export const metadata: Metadata = {
  title: "Page introuvable",
  robots: { index: false, follow: false },
};

export default function NotFound() {
  return (
    <section className="flex min-h-[70vh] items-center py-24">
      <Container>
        <div className="mx-auto max-w-lg text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-accent">
            Erreur 404
          </p>
          <h1 className="mt-5 text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">
            Cette page n&apos;existe pas.
          </h1>
          <p className="mt-6 text-lg leading-relaxed text-ink-muted">
            Le lien est peut-être incorrect ou la page a été déplacée.
          </p>
          <div className="mt-10">
            <Button href="/" size="lg">
              Retour à l&apos;accueil
            </Button>
          </div>
        </div>
      </Container>
    </section>
  );
}
