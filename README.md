# Life Maxing — landing page

Landing page premium pour la vente du guide PDF **Life Maxing**. Next.js
(App Router) + TypeScript + Tailwind CSS v4, paiement Stripe Checkout,
livraison automatique par email via Resend.

## Stack technique

- **Next.js 16** (App Router, React Server Components, TypeScript strict)
- **Tailwind CSS v4** — palette et thème centralisés dans `src/app/globals.css`
- **Stripe Checkout** — paiement carte / Apple Pay / Google Pay, sans dépendance JS côté client (redirection serveur)
- **Resend** — envoi de l'email de confirmation + du formulaire de contact
- Aucune image bitmap : la couverture 3D du livre, les icônes, le favicon et l'image de partage social sont tous générés en code (CSS 3D et `next/og`)

## Démarrage

```bash
npm install
cp .env.example .env.local   # puis renseignez vos clés (voir ci-dessous)
npm run dev
```

Le site est disponible sur http://localhost:3000.

```bash
npm run lint    # ESLint
npm run build   # build de production + vérification TypeScript
npm run start   # sert le build de production
```

## Variables d'environnement

Voir `.env.example` pour la liste complète et des commentaires détaillés.
Résumé :

| Variable | Obligatoire | Description |
|---|---|---|
| `STRIPE_SECRET_KEY` | oui | Clé secrète Stripe (`sk_test_...` ou `sk_live_...`) |
| `STRIPE_WEBHOOK_SECRET` | oui | Secret de signature du webhook Stripe |
| `RESEND_API_KEY` | oui | Clé API Resend, pour l'envoi des emails |
| `EMAIL_FROM` | non | Adresse d'expédition (domaine vérifié dans Resend) |
| `CONTACT_EMAIL` | non | Boîte qui reçoit les messages du formulaire de contact |
| `NEXT_PUBLIC_SITE_URL` | oui | URL publique complète du site (sans slash final) |
| `NEXT_PUBLIC_CONTACT_EMAIL` | non | Adresse affichée publiquement (footer, mentions légales) |

## Avant la mise en ligne — 4 étapes indispensables

### 1. Remplacer le manuscrit

Le fichier `private/life-maxing.pdf` est un **fichier de remplacement**
généré automatiquement (2 pages), qui permet de tester tout le parcours
d'achat dès aujourd'hui. Remplacez-le par le manuscrit final de 134 pages,
**en conservant exactement ce nom et cet emplacement** — aucune autre
modification n'est nécessaire, la route `/api/download` le sert tel quel.

### 2. Configurer Stripe

1. Créez un compte Stripe (ou utilisez un compte existant) et récupérez la
   clé secrète (`STRIPE_SECRET_KEY`).
2. Dans **Paramètres > Moyens de paiement**, activez les moyens souhaités
   (carte bancaire, Apple Pay, Google Pay...). Aucun code n'est nécessaire :
   Stripe Checkout les affiche automatiquement selon l'appareil du visiteur.
3. Pour Apple Pay, Stripe demande de vérifier votre nom de domaine
   (**Paramètres > Apple Pay**) une fois le site déployé sur son domaine
   définitif.
4. Créez un endpoint webhook pointant vers
   `https://votre-domaine.com/api/webhook`, abonné à l'événement
   `checkout.session.completed`, et copiez le secret de signature dans
   `STRIPE_WEBHOOK_SECRET`.
5. Le prix affiché est défini une seule fois, dans `src/lib/config.ts`
   (`product.priceEur`).

### 3. Configurer Resend

1. Créez un compte sur [resend.com](https://resend.com) et vérifiez votre
   nom de domaine d'envoi.
2. Renseignez `RESEND_API_KEY` et `EMAIL_FROM` (ex.
   `Life Maxing <contact@votre-domaine.com>`).

### 4. Compléter les pages légales

Les pages `/mentions-legales`, `/politique-de-confidentialite` et `/cgv`
contiennent des informations juridiques réelles (droit de rétractation,
médiation de la consommation, RGPD...) mais laissent volontairement en
placeholder — visibles en surbrillance dorée — les informations propres à
votre entreprise (raison sociale, forme juridique, adresse, SIRET,
hébergeur, médiateur de la consommation...). Recherchez `[` dans
`src/app/mentions-legales`, `src/app/politique-de-confidentialite` et
`src/app/cgv` pour les localiser toutes.

## Personnalisation

Tout ce qui est susceptible de changer souvent est centralisé :

- **Contenu produit, prix, FAQ, 5 parties du guide** : `src/lib/config.ts`
- **Palette de couleurs, police, animations** : `src/app/globals.css` (section `@theme`)
- **Couverture 3D du livre** : `src/components/ui/BookCover.tsx` et son module CSS associé
- **Textes des sections** : chaque section vit dans son propre fichier sous `src/components/sections/`

## Structure du projet

```
src/
  app/                    Routes (App Router)
    api/checkout/         Création de la session Stripe Checkout
    api/webhook/          Réception des événements Stripe (envoi email)
    api/download/         Téléchargement du PDF (vérifié via Stripe)
    api/contact/          Formulaire de contact (envoi via Resend)
    succes/                Page de confirmation + téléchargement immédiat
    mentions-legales/, politique-de-confidentialite/, cgv/, contact/
    icon.tsx, apple-icon.tsx, opengraph-image.tsx   Favicon / OG générés en code
    sitemap.ts, robots.ts, manifest.ts
  components/
    sections/             Une section de la landing page = un fichier
    ui/                   Composants réutilisables (Button, BookCover, Reveal...)
    layout/               Header, Footer
    icons/                Icônes SVG maison
    legal/                Mise en page commune des pages légales
    forms/                Formulaire de contact
  lib/
    config.ts             Constantes du site (source unique de vérité)
    stripe.ts, email.ts   Clients serveur Stripe / Resend
private/
  life-maxing.pdf         Le PDF vendu (hors dossier public : jamais accessible sans vérification de paiement)
```

## Déploiement

Le projet est prêt pour [Vercel](https://vercel.com) (créateur de
Next.js) : connectez le dépôt, renseignez les variables d'environnement
listées ci-dessus, déployez. Il fonctionne aussi sur toute plateforme
supportant Next.js en mode serveur (Node.js) — le site utilise des routes
API dynamiques (Stripe, email) et ne peut donc pas être exporté en HTML
statique pur.

## Qualité et performance

- Aucune image bitmap chargée par défaut (couverture, icônes et OG image
  sont du CSS/SVG ou générées à la volée) : temps de chargement minimal.
- Police auto-hébergée via `next/font` (aucune requête tierce).
- En-têtes de sécurité (CSP, HSTS, X-Frame-Options...) définis dans
  `next.config.ts`.
- Accessibilité : navigation clavier, lien d'évitement, contrastes
  vérifiés, `prefers-reduced-motion` respecté.
- SEO : métadonnées complètes, données structurées (Product, FAQPage,
  Organization), sitemap et robots.txt générés automatiquement.
