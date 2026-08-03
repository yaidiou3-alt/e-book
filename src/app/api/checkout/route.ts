import { NextResponse } from "next/server";
import { getStripe } from "@/lib/stripe";
import { priceInCents, product, site } from "@/lib/config";

/**
 * Crée une session Stripe Checkout et renvoie son URL. Le paiement lui-même
 * (carte, Apple Pay, Google Pay...) est entièrement géré par la page hébergée
 * par Stripe. `payment_method_types` n'est volontairement pas précisé : Stripe
 * Checkout affiche alors automatiquement tous les moyens de paiement activés
 * dans le Dashboard (Paramètres > Moyens de paiement).
 */
export async function POST(request: Request) {
  try {
    const stripe = getStripe();
    const origin = request.headers.get("origin") ?? new URL(request.url).origin;

    const session = await stripe.checkout.sessions.create({
      mode: "payment",
      line_items: [
        {
          quantity: 1,
          price_data: {
            currency: product.currency,
            unit_amount: priceInCents,
            product_data: {
              name: product.stripeProductName,
              description: site.description,
            },
          },
        },
      ],
      success_url: `${origin}/succes?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${origin}/`,
      metadata: {
        product: "life-maxing-ebook",
      },
      // Le contenu numérique étant livré immédiatement, la case ci-dessous
      // matérialise la renonciation expresse du client à son délai de
      // rétractation (CGV, article 5 — art. L221-28 13° du Code de la
      // consommation).
      consent_collection: { terms_of_service: "required" },
      custom_text: {
        terms_of_service_acceptance: {
          message: `J'accepte les [conditions générales de vente](${origin}/cgv) et je demande l'accès immédiat au guide, en renonçant à mon droit de rétractation.`,
        },
      },
    });

    if (!session.url) {
      throw new Error("missing_session_url");
    }

    return NextResponse.json({ url: session.url });
  } catch (error) {
    console.error("[api/checkout] failed to create session", error);
    return NextResponse.json(
      { error: "Impossible de démarrer le paiement pour le moment." },
      { status: 500 },
    );
  }
}
