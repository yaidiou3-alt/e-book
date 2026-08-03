/**
 * Constantes globales du site — source unique de vérité.
 *
 * Toute donnée produit (nom, prix, nombre de pages, liens...) vit ici afin
 * qu'une seule modification se répercute partout (hero, prix Stripe, SEO,
 * emails, pages légales...).
 *
 * Les secrets (clés API Stripe/Resend) ne se trouvent JAMAIS ici : ils sont
 * lus directement depuis `process.env` dans les fichiers serveur concernés
 * (src/lib/stripe.ts, src/lib/email.ts, src/app/api/**).
 */

export const site = {
  name: "Life Maxing",
  subtitle: "Deviens la meilleure version de toi-même, naturellement.",
  pillars: ["Corps", "Mental", "Apparence", "Compétences"] as const,
  description:
    "Life Maxing est un guide complet en PDF qui aide un homme à progresser durablement sur son corps, son mental, son apparence et ses compétences, grâce à une méthode structurée plutôt qu'à des conseils épars.",
  locale: "fr_FR",
  language: "Français",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.life-maxing.com",
  contactEmail: process.env.NEXT_PUBLIC_CONTACT_EMAIL ?? "contact@life-maxing.com",
} as const;

export const product = {
  format: "PDF",
  pageCount: 134,
  /** Prix affiché, en euros. Unique endroit à modifier pour changer le tarif. */
  priceEur: 27,
  currency: "eur",
  currencySymbol: "€",
  /** Nom du produit tel qu'il apparaît sur le reçu Stripe et dans les emails. */
  stripeProductName: "Life Maxing — Guide PDF",
} as const;

/** Prix en centimes, format attendu par l'API Stripe. */
export const priceInCents = Math.round(product.priceEur * 100);

/** Formate le prix pour l'affichage (ex. "27 €"). */
export function formatPrice(amountEur: number = product.priceEur): string {
  return new Intl.NumberFormat("fr-FR", {
    style: "currency",
    currency: product.currency.toUpperCase(),
    minimumFractionDigits: Number.isInteger(amountEur) ? 0 : 2,
    maximumFractionDigits: 2,
  }).format(amountEur);
}

export const parts = [
  {
    id: "corps",
    number: "01",
    title: "Corps",
    subtitle: "Les fondations biologiques",
    description:
      "Sommeil, énergie, alimentation, activité physique : les bases sur lesquelles tout le reste repose.",
  },
  {
    id: "mental",
    number: "02",
    title: "Mental",
    subtitle: "Reprendre les commandes",
    description:
      "Discipline, concentration, gestion des émotions et des distractions pour reprendre le contrôle de ses choix.",
  },
  {
    id: "apparence",
    number: "03",
    title: "Apparence",
    subtitle: "La présence",
    description:
      "Hygiène, style, posture et soin de soi : ce que l'on projette sans avoir à le dire.",
  },
  {
    id: "competences",
    number: "04",
    title: "Compétences",
    subtitle: "L'homme complet",
    description:
      "Communication, autonomie, culture générale et savoir-faire concrets pour gagner en indépendance.",
  },
  {
    id: "plan-action",
    number: "05",
    title: "Plan d'action",
    subtitle: "Passer à l'exécution",
    description:
      "Une trajectoire claire, semaine après semaine, pour transformer la lecture en habitudes réelles.",
  },
] as const;

export const faqItems = [
  {
    question: "Comment vais-je recevoir le livre ?",
    answer:
      "Immédiatement après votre paiement, vous accédez à une page de téléchargement direct. Un email de confirmation contenant également le lien vous est envoyé automatiquement, à conserver aussi longtemps que nécessaire.",
  },
  {
    question: "Est-ce un PDF ?",
    answer:
      "Oui. Life Maxing est un guide numérique au format PDF de 134 pages, mis en page avec soin pour une lecture confortable à l'écran.",
  },
  {
    question: "Puis-je le lire sur téléphone ?",
    answer:
      "Oui. Le PDF s'adapte à tous les lecteurs mobiles (iOS et Android) et se consulte aussi bien sur smartphone que sur tablette.",
  },
  {
    question: "Puis-je le lire sur ordinateur ?",
    answer:
      "Oui, avec n'importe quel lecteur PDF (Aperçu, Adobe Acrobat, navigateur...). Aucun logiciel particulier n'est nécessaire.",
  },
  {
    question: "Combien de pages contient-il ?",
    answer:
      "Le guide compte 134 pages, réparties en cinq parties structurées : Corps, Mental, Apparence, Compétences et Plan d'action.",
  },
  {
    question: "Combien de temps faut-il pour le lire ?",
    answer:
      "Une première lecture complète demande généralement entre trois et cinq heures. Le guide est cependant conçu pour être consulté par sections, au fil de votre progression.",
  },
] as const;
