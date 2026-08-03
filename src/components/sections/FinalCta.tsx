import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { BuyButton } from "@/components/ui/BuyButton";
import { DownloadIcon, LockIcon } from "@/components/icons/UiIcons";

export function FinalCta() {
  return (
    <section
      id="cta-final"
      className="bg-grain bg-bg-deep py-28 sm:py-32 lg:py-36"
    >
      <Container>
        <div className="mx-auto flex max-w-2xl flex-col items-center text-center">
          <Reveal>
            <h2 className="text-3xl font-extrabold leading-tight tracking-tight text-ink sm:text-4xl lg:text-5xl">
              La méthode existe.
              <br />
              <span className="text-ink-muted">Le reste vous appartient.</span>
            </h2>
          </Reveal>

          <Reveal delay={100}>
            <p className="mt-6 max-w-md text-lg leading-relaxed text-ink-muted">
              Life Maxing ne remplace pas votre discipline. Il lui donne une
              direction.
            </p>
          </Reveal>

          <Reveal delay={180} className="mt-10">
            <BuyButton size="lg" className="px-12">
              Obtenir mon exemplaire
            </BuyButton>
          </Reveal>

          <Reveal delay={240}>
            <div className="mt-6 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-sm text-ink-muted">
              <span className="inline-flex items-center gap-1.5">
                <LockIcon className="h-4 w-4 text-accent" />
                Paiement sécurisé
              </span>
              <span className="inline-flex items-center gap-1.5">
                <DownloadIcon className="h-4 w-4 text-accent" />
                Téléchargement immédiat
              </span>
              <span className="font-medium text-ink-faint">PDF</span>
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
