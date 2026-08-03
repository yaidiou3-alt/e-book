import type { Metadata } from "next";
import { LegalPage, LegalSection, Placeholder } from "@/components/legal/LegalLayout";
import { site } from "@/lib/config";

export const metadata: Metadata = {
  title: "Politique de confidentialité",
  description: `Politique de confidentialité du site ${site.name}.`,
  alternates: { canonical: "/politique-de-confidentialite" },
};

export default function PolitiqueDeConfidentialitePage() {
  return (
    <LegalPage
      title="Politique de confidentialité"
      updated={`Dernière mise à jour : ${new Date().toLocaleDateString("fr-FR", { year: "numeric", month: "long" })}`}
      intro="Nous accordons une attention particulière à la protection de vos données personnelles. Cette page explique quelles données sont collectées, pourquoi, et comment vous pouvez exercer vos droits."
    >
      <LegalSection title="Responsable du traitement">
        <p>
          Le responsable du traitement des données collectées sur ce site est{" "}
          <Placeholder>[Nom de l&apos;entreprise]</Placeholder>, joignable à
          l&apos;adresse{" "}
          <a href={`mailto:${site.contactEmail}`} className="text-ink underline underline-offset-4 hover:text-accent">
            {site.contactEmail}
          </a>
          .
        </p>
      </LegalSection>

      <LegalSection title="Données collectées">
        <p>Nous collectons uniquement les données nécessaires au traitement de votre commande :</p>
        <ul className="list-disc space-y-1 pl-5">
          <li>Adresse email (pour l&apos;envoi du guide et la confirmation de commande)</li>
          <li>Informations de paiement, traitées directement par Stripe (jamais stockées par nos soins)</li>
          <li>Le nom et les informations transmises via le formulaire de contact, le cas échéant</li>
        </ul>
        <p>
          Le site {site.name} n&apos;utilise aucun cookie publicitaire ni
          traceur tiers à des fins de suivi marketing.
        </p>
      </LegalSection>

      <LegalSection title="Finalités et base légale">
        <ul className="list-disc space-y-1 pl-5">
          <li>Traitement et livraison de votre commande — exécution du contrat</li>
          <li>Émission de justificatifs de vente — obligation légale</li>
          <li>Réponse à vos demandes via le formulaire de contact — intérêt légitime</li>
        </ul>
      </LegalSection>

      <LegalSection title="Destinataires des données">
        <p>Vos données peuvent être transmises aux prestataires suivants, dans la stricte mesure nécessaire à leur mission :</p>
        <ul className="list-disc space-y-1 pl-5">
          <li>Stripe (traitement du paiement)</li>
          <li>Notre prestataire d&apos;envoi d&apos;emails (délivrance du guide PDF)</li>
        </ul>
        <p>
          Ces prestataires sont susceptibles de traiter des données en dehors
          de l&apos;Union européenne, dans le cadre de garanties conformes au
          RGPD (clauses contractuelles types).
        </p>
      </LegalSection>

      <LegalSection title="Durée de conservation">
        <p>
          Les données liées à votre commande sont conservées pendant la durée
          nécessaire à la gestion de la relation commerciale, puis archivées
          conformément aux obligations légales de conservation des documents
          comptables (10 ans pour les factures).
        </p>
      </LegalSection>

      <LegalSection title="Vos droits">
        <p>
          Conformément au Règlement Général sur la Protection des Données
          (RGPD), vous disposez d&apos;un droit d&apos;accès, de
          rectification, d&apos;effacement, de limitation, d&apos;opposition
          et de portabilité de vos données. Vous pouvez exercer ces droits à
          tout moment en écrivant à{" "}
          <a href={`mailto:${site.contactEmail}`} className="text-ink underline underline-offset-4 hover:text-accent">
            {site.contactEmail}
          </a>
          . Vous disposez également du droit d&apos;introduire une réclamation
          auprès de la CNIL (www.cnil.fr).
        </p>
      </LegalSection>

      <LegalSection title="Sécurité">
        <p>
          Le paiement est intégralement géré par Stripe, certifié PCI-DSS
          niveau 1. Les échanges avec ce site sont chiffrés (HTTPS/SSL).
        </p>
      </LegalSection>
    </LegalPage>
  );
}
