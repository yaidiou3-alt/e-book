import Link from "next/link";
import { site } from "@/lib/config";
import { BuyButton } from "@/components/ui/BuyButton";

const navLinks = [
  { href: "#methode", label: "La méthode" },
  { href: "#piliers", label: "Les 5 piliers" },
  { href: "#progression", label: "Comment ça marche" },
  { href: "#faq", label: "FAQ" },
];

export function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-border bg-bg/75 backdrop-blur-md">
      <div className="mx-auto flex h-[4.5rem] w-full max-w-[1240px] items-center justify-between px-6 sm:px-8 lg:px-10">
        <Link
          href="/"
          className="text-[15px] font-bold tracking-tight text-ink"
          aria-label={`${site.name} — retour en haut de la page`}
        >
          {site.name}
          <span className="text-accent">.</span>
        </Link>

        <nav
          aria-label="Navigation principale"
          className="hidden items-center gap-9 md:flex"
        >
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm text-ink-muted transition-colors hover:text-ink"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <BuyButton size="sm" className="px-5 text-[13px] sm:px-6 sm:text-sm">
          Obtenir mon exemplaire
        </BuyButton>
      </div>
    </header>
  );
}
