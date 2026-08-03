import Stripe from "stripe";

let cachedClient: Stripe | null = null;

/**
 * Client Stripe côté serveur, initialisé une seule fois.
 * Nécessite la variable d'environnement STRIPE_SECRET_KEY.
 */
export function getStripe(): Stripe {
  if (cachedClient) return cachedClient;

  const secretKey = process.env.STRIPE_SECRET_KEY;
  if (!secretKey) {
    throw new Error(
      "STRIPE_SECRET_KEY est manquant. Ajoutez-le dans vos variables d'environnement.",
    );
  }

  cachedClient = new Stripe(secretKey);
  return cachedClient;
}
