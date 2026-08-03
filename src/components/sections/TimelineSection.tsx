import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { SectionLabel } from "@/components/ui/SectionLabel";

const steps = [
  {
    title: "Départ",
    description: "Vous commencez là où vous en êtes, sans jugement ni comparaison.",
  },
  {
    title: "Compréhension",
    description:
      "Vous comprenez enfin pourquoi certaines habitudes ne tenaient pas jusque-là.",
  },
  {
    title: "Application",
    description:
      "Vous mettez en place, une étape à la fois, ce que vous venez de comprendre.",
  },
  {
    title: "Transformation progressive",
    description:
      "Les changements s'accumulent, semaine après semaine, et deviennent visibles avec le temps.",
  },
];

export function TimelineSection() {
  return (
    <section id="progression" className="py-24 sm:py-28 lg:py-32">
      <Container>
        <div className="mx-auto max-w-2xl text-center">
          <Reveal>
            <SectionLabel>Le parcours</SectionLabel>
          </Reveal>
          <Reveal delay={80}>
            <h2 className="mt-5 text-3xl font-extrabold leading-tight tracking-tight text-ink sm:text-4xl lg:text-[2.75rem]">
              Une trajectoire, pas une promesse.
            </h2>
          </Reveal>
          <Reveal delay={140}>
            <p className="mt-6 text-lg leading-relaxed text-ink-muted">
              Life Maxing ne vous vend pas un résultat instantané. Le guide
              vous donne une direction claire et une méthode pour avancer,
              étape après étape.
            </p>
          </Reveal>
        </div>

        <ol className="relative mt-20 flex flex-col gap-10 lg:grid lg:grid-cols-4 lg:gap-6">
          <div
            aria-hidden="true"
            className="absolute bottom-2 left-6 top-2 w-px bg-border-strong lg:left-[12.5%] lg:right-[12.5%] lg:top-6 lg:bottom-auto lg:h-px lg:w-auto"
          />

          {steps.map((step, index) => (
            <li
              key={step.title}
              className="relative flex gap-5 lg:flex-col lg:items-center lg:gap-4 lg:text-center"
            >
              <Reveal
                delay={index * 110}
                className="relative z-10 flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-accent/40 bg-bg text-sm font-bold text-accent"
              >
                {String(index + 1).padStart(2, "0")}
              </Reveal>

              <Reveal delay={index * 110 + 60} className="pt-1.5 lg:pt-0">
                <h3 className="text-lg font-bold text-ink">{step.title}</h3>
                <p className="mt-1.5 max-w-[230px] text-sm leading-relaxed text-ink-muted lg:mx-auto">
                  {step.description}
                </p>
              </Reveal>
            </li>
          ))}
        </ol>

        <Reveal delay={500}>
          <p className="mx-auto mt-16 max-w-xl text-center text-sm leading-relaxed text-ink-faint">
            Le rythme de progression dépend de chacun. Life Maxing fournit la
            méthode ; l&apos;application vous appartient.
          </p>
        </Reveal>
      </Container>
    </section>
  );
}
