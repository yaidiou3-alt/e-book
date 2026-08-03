import type { Metadata } from "next";
import type Stripe from "stripe";
import { getStripe } from "@/lib/stripe";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { DownloadIcon, MailIcon } from "@/components/icons/UiIcons";
import { site } from "@/lib/config";

export const metadata: Metadata = {
  title: "Merci pour votre achat",
  robots: { index: false, follow: false },
};

interface SuccessPageProps {
  searchParams: Promise<{ session_id?: string }>;
}

async function getPaidSession(
  sessionId: string | undefined,
): Promise<Stripe.Checkout.Session | null> {
  if (!sessionId) return null;

  try {
    const stripe = getStripe();
    const session = await stripe.checkout.sessions.retrieve(sessionId);
    return session.payment_status === "paid" ? session : null;
  } catch (error) {
    console.error("[succes] unable to retrieve session", error);
    return null;
  }
}

export default async function SuccessPage({ searchParams }: SuccessPageProps) {
  const { session_id: sessionId } = await searchParams;
  const session = await getPaidSession(sessionId);

  return (
    <section className="flex min-h-[75vh] items-center py-24 sm:py-28">
      <Container>
        <div className="mx-auto max-w-xl text-center">
          {session ? (
            <>
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-accent">
                Merci pour votre confiance
              </p>
              <h1 className="mt-5 text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">
                Votre exemplaire est prêt.
              </h1>
              <p className="mt-6 text-lg leading-relaxed text-ink-muted">
                Votre paiement a bien été validé. Téléchargez votre PDF
                dès maintenant.
              </p>

              <div className="mt-10">
                <Button
                  href={`/api/download?session_id=${encodeURIComponent(sessionId as string)}`}
                  nativeLink
                  size="lg"
                >
                  <DownloadIcon className="h-5 w-5" />
                  Télécharger mon PDF
                </Button>
              </div>

              <p className="mt-8 inline-flex items-center gap-2 text-sm text-ink-muted">
                <MailIcon className="h-4 w-4 text-accent" />
                Un email de confirmation contenant ce même lien vient de
                vous être envoyé.
              </p>
            </>
          ) : (
            <>
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-accent">
                Confirmation
              </p>
              <h1 className="mt-5 text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">
                Paiement introuvable.
              </h1>
              <p className="mt-6 text-lg leading-relaxed text-ink-muted">
                Nous n&apos;avons pas retrouvé de paiement valide pour cette
                page. Si vous venez d&apos;effectuer un achat, vérifiez votre
                boîte mail : le lien de téléchargement y a été envoyé
                automatiquement. Sinon, écrivez-nous à{" "}
                <a
                  href={`mailto:${site.contactEmail}`}
                  className="text-ink underline underline-offset-4 hover:text-accent"
                >
                  {site.contactEmail}
                </a>
                .
              </p>
              <div className="mt-10">
                <Button href="/" variant="secondary" size="lg">
                  Retour à l&apos;accueil
                </Button>
              </div>
            </>
          )}
        </div>
      </Container>
    </section>
  );
}
