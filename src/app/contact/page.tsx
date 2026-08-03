import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { ContactForm } from "@/components/forms/ContactForm";
import { MailIcon } from "@/components/icons/UiIcons";
import { site } from "@/lib/config";

export const metadata: Metadata = {
  title: "Contact",
  description: `Contactez l'équipe ${site.name}.`,
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <section className="py-24 sm:py-28">
      <Container>
        <div className="mx-auto max-w-xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-accent">
            Contact
          </p>
          <h1 className="mt-5 text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">
            Une question ? Écrivez-nous.
          </h1>
          <p className="mt-6 text-lg leading-relaxed text-ink-muted">
            Nous répondons personnellement à chaque message, dans les
            meilleurs délais.
          </p>
        </div>

        <div className="mx-auto mt-12 max-w-lg">
          <ContactForm />

          <p className="mt-8 flex items-center justify-center gap-2 text-sm text-ink-muted">
            <MailIcon className="h-4 w-4 shrink-0 text-accent" />
            Ou directement à{" "}
            <a
              href={`mailto:${site.contactEmail}`}
              className="text-ink underline underline-offset-4 hover:text-accent"
            >
              {site.contactEmail}
            </a>
          </p>
        </div>
      </Container>
    </section>
  );
}
