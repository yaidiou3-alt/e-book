import { NextResponse } from "next/server";
import type Stripe from "stripe";
import { getStripe } from "@/lib/stripe";
import { sendPurchaseEmail } from "@/lib/email";
import { site } from "@/lib/config";

/**
 * Webhook Stripe. À configurer dans le Dashboard Stripe sur
 * `${domaine}/api/webhook`, abonné à l'événement `checkout.session.completed`.
 * Nécessite STRIPE_WEBHOOK_SECRET (fourni par Stripe lors de la création du
 * endpoint webhook).
 */
export async function POST(request: Request) {
  const signature = request.headers.get("stripe-signature");
  const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET;

  if (!signature || !webhookSecret) {
    console.error("[api/webhook] missing signature or webhook secret");
    return NextResponse.json({ error: "missing_signature" }, { status: 400 });
  }

  const payload = await request.text();
  const stripe = getStripe();

  let event: Stripe.Event;
  try {
    event = stripe.webhooks.constructEvent(payload, signature, webhookSecret);
  } catch (error) {
    console.error("[api/webhook] signature verification failed", error);
    return NextResponse.json({ error: "invalid_signature" }, { status: 400 });
  }

  if (event.type === "checkout.session.completed") {
    const session = event.data.object as Stripe.Checkout.Session;

    if (session.payment_status === "paid") {
      const email = session.customer_details?.email ?? session.customer_email;

      if (email) {
        const downloadUrl = `${site.url}/succes?session_id=${encodeURIComponent(session.id)}`;
        try {
          await sendPurchaseEmail({ to: email, downloadUrl });
        } catch (error) {
          // On ne fait pas échouer le webhook pour autant : le téléchargement
          // immédiat depuis /succes reste disponible, et Stripe ré-essaierait
          // inutilement un webhook qui a par ailleurs bien fonctionné.
          console.error("[api/webhook] failed to send purchase email", error);
        }
      } else {
        console.error(
          "[api/webhook] completed session without customer email",
          session.id,
        );
      }
    }
  }

  return NextResponse.json({ received: true });
}
