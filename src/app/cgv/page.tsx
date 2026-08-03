import type { Metadata } from "next";
import { LegalPage, LegalSection, Placeholder } from "@/components/legal/LegalLayout";
import { formatPrice, product, site } from "@/lib/config";

export const metadata: Metadata = {
  title: "Conditions générales de vente",
  description: `Conditions générales de vente du guide ${site.name}.`,
  alternates: { canonical: "/cgv" },
};

export default function CgvPage() {
  return (
    <LegalPage
      title="Conditions générales de vente"
      updated={`Dernière mise à jour : ${new Date().toLocaleDateString("fr-FR", { year: "numeric", month: "long" })}`}
      intro="Les présentes conditions générales de vente régissent exclusivement la vente du guide numérique Life Maxing par l'éditeur du site à ses clients."
    >
      <LegalSection title="1. Produit">
        <p>
          Le site {site.name} propose à la vente un unique produit numérique
          : le guide {site.name} au format PDF ({product.pageCount} pages),
          téléchargeable après paiement. Il ne s&apos;agit pas d&apos;un bien
          physique et aucun envoi postal n&apos;a lieu.
        </p>
      </LegalSection>

      <LegalSection title="2. Prix">
        <p>
          Le guide est proposé au prix de {formatPrice()}, toutes taxes
          comprises. Le prix applicable est celui affiché sur le site au
          moment de la commande. <Placeholder>[Précisez si la TVA est applicable ou si vous relevez d&apos;un régime de franchise en base de TVA]</Placeholder>.
        </p>
      </LegalSection>

      <LegalSection title="3. Paiement">
        <p>
          Le paiement s&apos;effectue en une fois, au moment de la commande,
          via Stripe. Les moyens de paiement acceptés dépendent de votre
          appareil et de votre banque : carte bancaire, Apple Pay, Google Pay
          et autres moyens proposés par Stripe. La commande n&apos;est
          confirmée qu&apos;après validation du paiement par Stripe.
        </p>
      </LegalSection>

      <LegalSection title="4. Livraison et accès au contenu">
        <p>
          L&apos;accès au guide est immédiat après validation du paiement :
          une page de téléchargement s&apos;affiche automatiquement, et un
          email de confirmation contenant un lien de téléchargement vous est
          envoyé à l&apos;adresse renseignée lors de la commande.
        </p>
      </LegalSection>

      <LegalSection title="5. Droit de rétractation">
        <p>
          Conformément à l&apos;article L221-28 13° du Code de la
          consommation, le droit de rétractation ne peut pas être exercé pour
          les contenus numériques fournis sur un support immatériel dont
          l&apos;exécution a commencé après accord préalable exprès du
          consommateur et renoncement exprès à son droit de rétractation.
        </p>
        <p>
          En validant votre commande et en accédant immédiatement au
          téléchargement du guide, vous reconnaissez demander expressément
          l&apos;exécution immédiate de la prestation et renoncer à votre
          droit de rétractation de 14 jours applicable aux ventes à distance.
        </p>
      </LegalSection>

      <LegalSection title="6. Propriété intellectuelle et usage autorisé">
        <p>
          Le guide {site.name} est destiné à un usage strictement personnel.
          Toute reproduction, revente, prêt, partage ou diffusion, en tout ou
          partie, sous quelque forme que ce soit, est strictement interdite
          sans autorisation écrite préalable.
        </p>
      </LegalSection>

      <LegalSection title="7. Nature du contenu et responsabilité">
        <p>
          Le guide {site.name} a une vocation informative et éducative. Il ne
          constitue ni un avis médical, ni un avis professionnel
          personnalisé. Les résultats dépendent de l&apos;implication de
          chaque lecteur et ne sauraient être garantis. Il est recommandé de
          consulter un professionnel de santé avant d&apos;entreprendre tout
          changement significatif d&apos;hygiène de vie ou d&apos;activité
          physique.
        </p>
      </LegalSection>

      <LegalSection title="8. Support et réclamations">
        <p>
          Pour toute question relative à votre commande, contactez-nous à{" "}
          <a href={`mailto:${site.contactEmail}`} className="text-ink underline underline-offset-4 hover:text-accent">
            {site.contactEmail}
          </a>{" "}
          ou via notre{" "}
          <a href="/contact" className="text-ink underline underline-offset-4 hover:text-accent">
            formulaire de contact
          </a>
          . Nous nous engageons à répondre dans les meilleurs délais.
        </p>
      </LegalSection>

      <LegalSection title="9. Médiation de la consommation">
        <p>
          Conformément aux articles L616-1 et R616-1 du Code de la
          consommation, tout consommateur a le droit de recourir gratuitement
          à un médiateur de la consommation en vue de la résolution amiable
          d&apos;un litige. Le médiateur compétent est :{" "}
          <Placeholder>[Nom et coordonnées du médiateur de la consommation]</Placeholder>.
        </p>
      </LegalSection>

      <LegalSection title="10. Droit applicable">
        <p>
          Les présentes conditions générales de vente sont soumises au droit
          français. En cas de litige, une solution amiable sera recherchée en
          priorité avant toute action judiciaire.
        </p>
      </LegalSection>
    </LegalPage>
  );
}
