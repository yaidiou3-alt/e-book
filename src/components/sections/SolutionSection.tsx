import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { SectionLabel } from "@/components/ui/SectionLabel";

export function SolutionSection() {
  return (
    <section id="methode" className="bg-bg-elevated py-24 sm:py-28 lg:py-32">
      <Container>
        <div className="mx-auto max-w-3xl text-center">
          <Reveal>
            <SectionLabel>La méthode</SectionLabel>
          </Reveal>

          <Reveal delay={80}>
            <h2 className="mt-5 text-3xl font-extrabold leading-tight tracking-tight text-ink sm:text-4xl lg:text-[2.75rem]">
              Un système. Pas une liste de conseils.
            </h2>
          </Reveal>

          <Reveal delay={150}>
            <p className="mt-8 text-xl leading-relaxed text-ink sm:text-2xl">
              Life Maxing n&apos;empile pas des astuces. C&apos;est une
              méthode construite comme un système, où chaque partie
              s&apos;appuie sur la précédente pour produire des résultats qui
              tiennent dans la durée.
            </p>
          </Reveal>

          <Reveal delay={220}>
            <p className="mt-6 text-base leading-relaxed text-ink-muted sm:text-lg">
              Le corps soutient le mental. Le mental soutient la discipline.
              La discipline nourrit l&apos;apparence et les compétences. Et un
              plan d&apos;action réunit chaque brique dans une progression
              concrète, semaine après semaine — jusqu&apos;à ce que les cinq
              parties deviennent une seule trajectoire cohérente.
            </p>
          </Reveal>

          <Reveal delay={280}>
            <p className="mt-10 text-sm font-semibold uppercase tracking-[0.16em] text-accent">
              Cinq parties. Un seul fil conducteur.
            </p>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
