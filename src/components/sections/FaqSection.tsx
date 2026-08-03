import { faqItems } from "@/lib/config";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { ChevronDownIcon } from "@/components/icons/UiIcons";

export function FaqSection() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqItems.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };

  return (
    <section id="faq" className="bg-bg-elevated py-24 sm:py-28 lg:py-32">
      <Container>
        <div className="mx-auto max-w-2xl text-center">
          <Reveal>
            <SectionLabel>Questions fréquentes</SectionLabel>
          </Reveal>
          <Reveal delay={80}>
            <h2 className="mt-5 text-3xl font-extrabold leading-tight tracking-tight text-ink sm:text-4xl lg:text-[2.75rem]">
              Ce que vous devez savoir.
            </h2>
          </Reveal>
        </div>

        <Reveal delay={150} className="mx-auto mt-12 max-w-3xl">
          <div className="divide-y divide-border rounded-2xl border border-border bg-bg">
            {faqItems.map((item, index) => (
              <details
                key={item.question}
                className="group px-6 py-5 sm:px-8 sm:py-6"
                open={index === 0}
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-base font-semibold text-ink marker:content-none [&::-webkit-details-marker]:hidden sm:text-lg">
                  {item.question}
                  <ChevronDownIcon className="h-5 w-5 shrink-0 text-ink-muted transition-transform duration-300 group-open:rotate-180" />
                </summary>
                <p className="mt-4 text-[0.95rem] leading-relaxed text-ink-muted">
                  {item.answer}
                </p>
              </details>
            ))}
          </div>
        </Reveal>
      </Container>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
    </section>
  );
}
