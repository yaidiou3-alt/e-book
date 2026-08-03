import type { ReactElement } from "react";
import { parts } from "@/lib/config";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { SectionLabel } from "@/components/ui/SectionLabel";
import {
  AppearanceIcon,
  BodyIcon,
  MindIcon,
  PlanIcon,
  SkillsIcon,
} from "@/components/icons/PillarIcons";
import type { IconProps } from "@/components/icons/Icon";

const icons: Record<(typeof parts)[number]["id"], (props: IconProps) => ReactElement> = {
  corps: BodyIcon,
  mental: MindIcon,
  apparence: AppearanceIcon,
  competences: SkillsIcon,
  "plan-action": PlanIcon,
};

export function PartsGrid() {
  const pillars = parts.slice(0, 4);
  const actionPlan = parts[4];

  return (
    <section id="piliers" className="py-24 sm:py-28 lg:py-32">
      <Container>
        <div className="max-w-2xl">
          <Reveal>
            <SectionLabel>Les 5 piliers</SectionLabel>
          </Reveal>
          <Reveal delay={80}>
            <h2 className="mt-5 text-3xl font-extrabold leading-tight tracking-tight text-ink sm:text-4xl lg:text-[2.75rem]">
              Cinq parties, pensées comme un tout.
            </h2>
          </Reveal>
          <Reveal delay={140}>
            <p className="mt-6 text-lg leading-relaxed text-ink-muted">
              Chaque partie traite un domaine précis, dans un ordre qui a du
              sens — des fondations biologiques jusqu&apos;au passage à
              l&apos;action.
            </p>
          </Reveal>
        </div>

        <ul className="mt-14 grid list-none grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {pillars.map((part, index) => {
            const Icon = icons[part.id];
            return (
              <li key={part.id}>
                <Reveal delay={index * 90} className="h-full">
                  <article className="flex h-full flex-col rounded-2xl border border-border bg-bg-elevated p-7 transition-all duration-300 hover:-translate-y-1.5 hover:border-accent/40 hover:bg-bg-elevated-2 sm:p-8">
                    <div className="flex items-start justify-between">
                      <span className="flex h-12 w-12 items-center justify-center rounded-full bg-accent/10 text-accent">
                        <Icon className="h-6 w-6" />
                      </span>
                      <span className="font-mono text-xs text-ink-faint">
                        {part.number}
                      </span>
                    </div>

                    <h3 className="mt-6 text-xl font-bold text-ink">
                      {part.title}
                    </h3>
                    <p className="mt-1 text-sm font-medium text-accent">
                      {part.subtitle}
                    </p>
                    <p className="mt-4 text-[0.95rem] leading-relaxed text-ink-muted">
                      {part.description}
                    </p>
                  </article>
                </Reveal>
              </li>
            );
          })}
        </ul>

        <Reveal delay={360} className="mt-6">
          <article className="flex flex-col gap-6 rounded-2xl border border-accent/30 bg-gradient-to-br from-bg-elevated to-bg-elevated-2 p-8 sm:flex-row sm:items-center sm:justify-between sm:p-10">
            <div className="flex items-start gap-5 sm:items-center">
              <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-accent/15 text-accent">
                <PlanIcon className="h-7 w-7" />
              </span>
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-accent">
                  {actionPlan.number} · {actionPlan.subtitle}
                </p>
                <h3 className="mt-1 text-2xl font-bold text-ink">
                  {actionPlan.title}
                </h3>
              </div>
            </div>
            <p className="max-w-md text-[0.95rem] leading-relaxed text-ink-muted sm:text-right">
              {actionPlan.description}
            </p>
          </article>
        </Reveal>
      </Container>
    </section>
  );
}
