import { Resend } from "resend";
import { site } from "./config";

let cachedClient: Resend | null = null;

function getResend(): Resend {
  if (cachedClient) return cachedClient;

  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    throw new Error(
      "RESEND_API_KEY est manquant. Ajoutez-le dans vos variables d'environnement.",
    );
  }

  cachedClient = new Resend(apiKey);
  return cachedClient;
}

function getFromAddress(): string {
  if (process.env.EMAIL_FROM) return process.env.EMAIL_FROM;
  try {
    const hostname = new URL(site.url).hostname;
    return `${site.name} <contact@${hostname}>`;
  } catch {
    return `${site.name} <contact@example.com>`;
  }
}

interface SendPurchaseEmailParams {
  to: string;
  downloadUrl: string;
}

/**
 * Email envoyé automatiquement après un paiement réussi (déclenché par le
 * webhook Stripe `checkout.session.completed`). Contient le lien sécurisé de
 * téléchargement, à conserver aussi longtemps que nécessaire.
 */
export async function sendPurchaseEmail({
  to,
  downloadUrl,
}: SendPurchaseEmailParams): Promise<void> {
  const resend = getResend();

  await resend.emails.send({
    from: getFromAddress(),
    to,
    subject: `Votre exemplaire de ${site.name} est prêt`,
    html: renderPurchaseEmailHtml(downloadUrl),
    text: renderPurchaseEmailText(downloadUrl),
  });
}

function renderPurchaseEmailHtml(downloadUrl: string): string {
  return `<!doctype html>
<html lang="fr">
  <body style="margin:0;padding:32px 16px;background-color:#131315;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Helvetica,Arial,sans-serif;">
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:480px;margin:0 auto;">
      <tr>
        <td style="padding-bottom:28px;text-align:center;">
          <span style="font-size:16px;font-weight:700;color:#f6f4ef;letter-spacing:-0.01em;">
            ${site.name}<span style="color:#c6a664;">.</span>
          </span>
        </td>
      </tr>
      <tr>
        <td style="background-color:#1a1a1d;border:1px solid rgba(246,244,239,0.1);border-radius:16px;padding:40px 32px;text-align:center;">
          <p style="margin:0 0 8px;font-size:11px;font-weight:600;letter-spacing:0.18em;text-transform:uppercase;color:#c6a664;">
            Merci pour votre confiance
          </p>
          <h1 style="margin:0 0 16px;font-size:22px;line-height:1.3;color:#f6f4ef;">
            Votre exemplaire est prêt.
          </h1>
          <p style="margin:0 0 28px;font-size:15px;line-height:1.6;color:#aca9a2;">
            Voici votre lien de téléchargement sécurisé pour le guide PDF
            ${site.name}. Conservez cet email : ce lien reste valable aussi
            longtemps que nécessaire.
          </p>
          <a
            href="${downloadUrl}"
            style="display:inline-block;background-color:#c6a664;color:#17160f;font-weight:600;font-size:15px;text-decoration:none;padding:14px 32px;border-radius:999px;"
          >
            Télécharger mon PDF
          </a>
        </td>
      </tr>
      <tr>
        <td style="padding-top:28px;text-align:center;">
          <p style="margin:0;font-size:12px;line-height:1.6;color:#726f68;">
            Besoin d'aide ? Écrivez-nous à
            <a href="mailto:${site.contactEmail}" style="color:#aca9a2;">${site.contactEmail}</a>.
            <br />
            © ${new Date().getFullYear()} ${site.name}. Tous droits réservés.
          </p>
        </td>
      </tr>
    </table>
  </body>
</html>`;
}

function renderPurchaseEmailText(downloadUrl: string): string {
  return [
    `Merci pour votre confiance.`,
    ``,
    `Votre exemplaire de ${site.name} est prêt. Voici votre lien de téléchargement sécurisé :`,
    downloadUrl,
    ``,
    `Conservez cet email : ce lien reste valable aussi longtemps que nécessaire.`,
    ``,
    `Besoin d'aide ? Écrivez-nous à ${site.contactEmail}.`,
  ].join("\n");
}

interface SendContactMessageParams {
  name: string;
  email: string;
  message: string;
}

/** Relaie un message du formulaire de contact vers la boîte mail du site. */
export async function sendContactMessage({
  name,
  email,
  message,
}: SendContactMessageParams): Promise<void> {
  const resend = getResend();
  const to = process.env.CONTACT_EMAIL ?? site.contactEmail;

  await resend.emails.send({
    from: getFromAddress(),
    to,
    replyTo: email,
    subject: `Nouveau message de contact — ${name}`,
    html: renderContactEmailHtml({ name, email, message }),
    text: `Nouveau message de ${name} (${email}) :\n\n${message}`,
  });
}

function renderContactEmailHtml({
  name,
  email,
  message,
}: SendContactMessageParams): string {
  const safeMessage = escapeHtml(message).replace(/\n/g, "<br />");

  return `<!doctype html>
<html lang="fr">
  <body style="margin:0;padding:32px 16px;background-color:#131315;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Helvetica,Arial,sans-serif;">
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:480px;margin:0 auto;">
      <tr>
        <td style="background-color:#1a1a1d;border:1px solid rgba(246,244,239,0.1);border-radius:16px;padding:32px;">
          <p style="margin:0 0 8px;font-size:11px;font-weight:600;letter-spacing:0.18em;text-transform:uppercase;color:#c6a664;">
            Formulaire de contact
          </p>
          <h1 style="margin:0 0 20px;font-size:20px;color:#f6f4ef;">
            Nouveau message de ${escapeHtml(name)}
          </h1>
          <p style="margin:0 0 16px;font-size:14px;color:#aca9a2;">
            De : ${escapeHtml(name)} &lt;${escapeHtml(email)}&gt;
          </p>
          <p style="margin:0;font-size:15px;line-height:1.6;color:#f6f4ef;white-space:pre-wrap;">
            ${safeMessage}
          </p>
        </td>
      </tr>
    </table>
  </body>
</html>`;
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}
