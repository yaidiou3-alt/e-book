import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { SectionLabel } from "@/components/ui/SectionLabel";

const symptoms = [
  "Des dizaines de vidéos regardées, aucune ligne directrice.",
  "Un contenu différent chaque semaine, jamais de méthode suivie jusqu'au bout.",
  "Des habitudes commencées avec enthousiasme, abandonnées quelques semaines plus tard.",
  "Une discipline qui dépend de la motivation du jour plutôt que d'un système.",
  "Des efforts isolés — le corps d'un côté, le mental de l'autre — sans vision d'ensemble.",
];

export function ProblemSection() {
  return (
    <section id="constat" className="py-24 sm:py-28 lg:py-32">
      <Container>
        <Reveal>
          <SectionLabel>Le constat</SectionLabel>
        </Reveal>

        <Reveal delay={80}>
          <h2 className="mt-5 max-w-2xl text-3xl font-extrabold leading-tight tracking-tight text-ink sm:text-4xl lg:text-[2.75rem]">
            La volonté ne manque pas.{" "}
            <span className="text-ink-muted">La méthode, si.</span>
          </h2>
        </Reveal>

        <div className="mt-14 grid gap-10 lg:grid-cols-12 lg:gap-8">
          <Reveal delay={140} className="lg:col-span-5">
            <div className="space-y-6 text-lg leading-relaxed text-ink-muted">
              <p>
                Chaque année, des milliers d&apos;hommes décident de reprendre
                leur vie en main : plus de sport, plus de discipline, une
                meilleure image, plus de compétences. Le problème n&apos;est
                presque jamais l&apos;envie d&apos;y arriver.
              </p>
              <p>
                Le résultat, lui, se ressemble souvent : beaucoup
                d&apos;efforts, peu de constance, et une progression qui reste
                invisible.
              </p>
            </div>
          </Reveal>

          <Reveal delay={200} className="lg:col-span-7">
            <ul className="space-y-5 border-l border-border pl-6 sm:pl-8">
              {symptoms.map((item) => (
                <li key={item} className="flex gap-4">
                  <span
                    aria-hidden="true"
                    className="mt-[0.65rem] h-px w-4 shrink-0 bg-border-strong"
                  />
                  <span className="text-base leading-relaxed text-ink sm:text-[1.05rem]">
                    {item}
                  </span>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
