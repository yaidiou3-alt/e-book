import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { CheckIcon } from "@/components/icons/UiIcons";

const benefits = [
  {
    title: "Une méthode",
    description:
      "Une trame claire à suivre, plutôt que des conseils isolés à assembler vous-même.",
  },
  {
    title: "Une structure",
    description:
      "Cinq parties organisées dans un ordre logique, du plus fondamental au plus avancé.",
  },
  {
    title: "Une progression",
    description:
      "Des étapes pensées pour s'enchaîner, pas une liste à cocher au hasard.",
  },
  {
    title: "Des habitudes",
    description:
      "Des actions simples et répétables, conçues pour s'ancrer dans votre quotidien.",
  },
  {
    title: "Une meilleure organisation",
    description:
      "Un cadre pour prioriser vos efforts, plutôt que de tout mener de front.",
  },
  {
    title: "Une meilleure compréhension de vous-même",
    description:
      "Des repères concrets pour identifier ce qui vous freine réellement.",
  },
];

export function BenefitsSection() {
  return (
    <section id="contenu" className="bg-bg-elevated py-24 sm:py-28 lg:py-32">
      <Container>
        <div className="max-w-2xl">
          <Reveal>
            <SectionLabel>Ce que vous obtenez</SectionLabel>
          </Reveal>
          <Reveal delay={80}>
            <h2 className="mt-5 text-3xl font-extrabold leading-tight tracking-tight text-ink sm:text-4xl lg:text-[2.75rem]">
              Plus qu&apos;un document de 134 pages.
            </h2>
          </Reveal>
          <Reveal delay={140}>
            <p className="mt-6 text-lg leading-relaxed text-ink-muted">
              134 pages, ce n&apos;est qu&apos;un format. Ce que vous obtenez
              concrètement va plus loin :
            </p>
          </Reveal>
        </div>

        <ul className="mt-12 grid list-none grid-cols-1 gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
          {benefits.map((benefit, index) => (
            <li key={benefit.title}>
              <Reveal delay={index * 70} className="flex h-full gap-4">
                <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-accent/10 text-accent">
                  <CheckIcon className="h-4 w-4" />
                </span>
                <div>
                  <h3 className="text-base font-semibold text-ink">
                    {benefit.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-ink-muted">
                    {benefit.description}
                  </p>
                </div>
              </Reveal>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
