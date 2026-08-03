import type { Metadata } from "next";
import { LegalPage, LegalSection, Placeholder } from "@/components/legal/LegalLayout";
import { site } from "@/lib/config";

export const metadata: Metadata = {
  title: "Mentions légales",
  description: `Mentions légales du site ${site.name}.`,
  alternates: { canonical: "/mentions-legales" },
};

export default function MentionsLegalesPage() {
  return (
    <LegalPage
      title="Mentions légales"
      updated={`Dernière mise à jour : ${new Date().toLocaleDateString("fr-FR", { year: "numeric", month: "long" })}`}
    >
      <LegalSection title="Éditeur du site">
        <p>Le site {site.name} est édité par :</p>
        <ul className="list-disc space-y-1 pl-5">
          <li><Placeholder>[Nom de l&apos;entreprise ou nom et prénom]</Placeholder></li>
          <li><Placeholder>[Forme juridique — ex. auto-entrepreneur, SASU...]</Placeholder></li>
          <li><Placeholder>[Adresse postale complète]</Placeholder></li>
          <li><Placeholder>[Numéro SIRET]</Placeholder></li>
          <li>
            Email :{" "}
            <a href={`mailto:${site.contactEmail}`} className="text-ink underline underline-offset-4 hover:text-accent">
              {site.contactEmail}
            </a>
          </li>
          <li>Directeur de la publication : <Placeholder>[Nom et prénom]</Placeholder></li>
        </ul>
      </LegalSection>

      <LegalSection title="Hébergement">
        <p>Le site est hébergé par :</p>
        <ul className="list-disc space-y-1 pl-5">
          <li><Placeholder>[Nom de l&apos;hébergeur]</Placeholder></li>
          <li><Placeholder>[Adresse de l&apos;hébergeur]</Placeholder></li>
        </ul>
      </LegalSection>

      <LegalSection title="Propriété intellectuelle">
        <p>
          L&apos;ensemble des contenus présents sur ce site (textes, mise en
          page, design, éléments graphiques, ainsi que le guide {site.name}{" "}
          au format PDF) sont protégés par le droit d&apos;auteur. Toute
          reproduction, représentation, modification ou diffusion, totale ou
          partielle, sans autorisation préalable, est interdite.
        </p>
      </LegalSection>

      <LegalSection title="Paiement et données bancaires">
        <p>
          Les paiements effectués sur ce site sont traités par Stripe, un
          prestataire certifié PCI-DSS. {site.name} ne collecte ni ne stocke
          aucune donnée de carte bancaire : ces informations transitent
          directement et de façon chiffrée vers Stripe.
        </p>
      </LegalSection>

      <LegalSection title="Contact">
        <p>
          Pour toute question relative au site ou à votre commande, vous
          pouvez nous écrire à{" "}
          <a href={`mailto:${site.contactEmail}`} className="text-ink underline underline-offset-4 hover:text-accent">
            {site.contactEmail}
          </a>{" "}
          ou via notre{" "}
          <a href="/contact" className="text-ink underline underline-offset-4 hover:text-accent">
            formulaire de contact
          </a>
          .
        </p>
      </LegalSection>
    </LegalPage>
  );
}
