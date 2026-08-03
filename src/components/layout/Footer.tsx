import Link from "next/link";
import { site } from "@/lib/config";
import { CreditCardIcon, LockIcon, MailIcon } from "@/components/icons/UiIcons";

const explore = [
  { href: "#methode", label: "La méthode" },
  { href: "#piliers", label: "Les 5 piliers" },
  { href: "#faq", label: "FAQ" },
];

const legal = [
  { href: "/mentions-legales", label: "Mentions légales" },
  { href: "/politique-de-confidentialite", label: "Politique de confidentialité" },
  { href: "/cgv", label: "Conditions générales de vente" },
];

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-border bg-bg-deep">
      <div className="mx-auto w-full max-w-[1240px] px-6 py-16 sm:px-8 lg:px-10 lg:py-20">
        <div className="grid grid-cols-2 gap-10 sm:grid-cols-4">
          <div className="col-span-2 sm:col-span-1">
            <p className="text-[15px] font-bold tracking-tight text-ink">
              {site.name}
              <span className="text-accent">.</span>
            </p>
            <p className="mt-4 max-w-[220px] text-sm leading-relaxed text-ink-muted">
              {site.subtitle}
            </p>
          </div>

          <nav aria-label="Explorer">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-ink-faint">
              Explorer
            </p>
            <ul className="mt-4 space-y-3">
              {explore.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="text-sm text-ink-muted transition-colors hover:text-ink"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Informations légales">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-ink-faint">
              Informations légales
            </p>
            <ul className="mt-4 space-y-3">
              {legal.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-sm text-ink-muted transition-colors hover:text-ink"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-ink-faint">
              Contact
            </p>
            <ul className="mt-4 space-y-3">
              <li>
                <Link
                  href="/contact"
                  className="text-sm text-ink-muted transition-colors hover:text-ink"
                >
                  Formulaire de contact
                </Link>
              </li>
              <li>
                <a
                  href={`mailto:${site.contactEmail}`}
                  className="inline-flex items-center gap-1.5 text-sm text-ink-muted transition-colors hover:text-ink"
                >
                  <MailIcon className="h-4 w-4 shrink-0" />
                  {site.contactEmail}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col-reverse items-center gap-6 border-t border-border pt-8 sm:flex-row sm:justify-between">
          <p className="text-xs text-ink-faint">
            © {year} {site.name}. Tous droits réservés.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-3 text-xs text-ink-faint">
            <span className="inline-flex items-center gap-1.5">
              <LockIcon className="h-4 w-4 text-accent" />
              Paiement sécurisé SSL
            </span>
            <span className="inline-flex items-center gap-1.5">
              <CreditCardIcon className="h-4 w-4 text-accent" />
              Carte bancaire
            </span>
            <span className="rounded-full border border-border-strong px-2.5 py-1">
              Apple Pay
            </span>
            <span className="rounded-full border border-border-strong px-2.5 py-1">
              Google Pay
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
