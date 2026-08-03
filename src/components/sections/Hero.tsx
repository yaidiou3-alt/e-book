import { site } from "@/lib/config";
import { BookCover } from "@/components/ui/BookCover";
import { BuyButton } from "@/components/ui/BuyButton";
import { Container } from "@/components/ui/Container";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { DownloadIcon, LockIcon } from "@/components/icons/UiIcons";

/**
 * Le hero est toujours visible dès le premier affichage (personne n'y
 * "arrive" en scrollant) : contrairement au reste du site, son contenu est
 * rendu immédiatement, sans animation d'apparition. Un fade-in y coûterait
 * du LCP pour un bénéfice visuel nul — le "scroll reveal" garde tout son
 * sens plus bas, sur le contenu que l'on découvre en avançant dans la page.
 */
export function Hero() {
  return (
    <section
      id="hero"
      className="bg-grain relative overflow-hidden pt-16 pb-20 sm:pt-20 sm:pb-28 lg:pb-32"
    >
      {/* Lueur d'ambiance très discrète, purement décorative */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-0 h-[560px] w-[900px] -translate-x-1/2 -translate-y-1/3 rounded-full bg-accent/[0.06] blur-3xl"
      />

      <Container className="relative">
        <div className="grid gap-14 lg:grid-cols-2 lg:items-center lg:gap-16">
          <div>
            <SectionLabel>{site.pillars.join(" · ")}</SectionLabel>

            <h1 className="mt-5 text-[2.75rem] font-extrabold leading-[1.03] tracking-tight text-ink sm:text-6xl lg:text-[4.25rem]">
              {site.name}
            </h1>

            <p className="mt-6 max-w-lg text-xl leading-snug text-ink sm:text-2xl">
              {site.subtitle}
            </p>

            {/* Couverture — visible uniquement sur mobile/tablette, entre le sous-titre et la description */}
            <div className="my-10 flex justify-center lg:hidden">
              <BookCover className="w-[210px] sm:w-[250px]" />
            </div>

            <p className="mt-6 max-w-lg text-base leading-relaxed text-ink-muted sm:text-lg">
              {site.name} réunit, dans un seul guide structuré, les
              fondations que la plupart des hommes tentent de reconstruire
              seuls : corps, mental, apparence et compétences. Une méthode
              claire, pensée pour être appliquée dans l&apos;ordre, à votre
              rythme — pas une liste de conseils de plus.
            </p>

            <div className="mt-9 flex flex-col items-start gap-4">
              <BuyButton>Obtenir mon exemplaire</BuyButton>

              <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-ink-muted">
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
            </div>
          </div>

          {/* Couverture — colonne dédiée sur desktop */}
          <div className="hidden justify-center lg:flex">
            <BookCover className="w-[300px] xl:w-[360px]" />
          </div>
        </div>
      </Container>

      {/* Sentinelle : déclenche la barre d'achat persistante (mobile) une fois le hero passé */}
      <div id="hero-cta-sentinel" aria-hidden="true" />
    </section>
  );
}
