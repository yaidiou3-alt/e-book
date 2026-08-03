"use client";

import { useState, type FormEvent } from "react";
import { Button } from "@/components/ui/Button";
import { site } from "@/lib/config";

type Status = "idle" | "loading" | "success" | "error";

const inputClasses =
  "mt-2 w-full rounded-xl border border-border-strong bg-bg-elevated px-4 py-3 text-[0.95rem] text-ink placeholder:text-ink-faint transition-colors focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/25";

export function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("loading");

    const form = event.currentTarget;
    const data = new FormData(form);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: data.get("name"),
          email: data.get("email"),
          message: data.get("message"),
          company: data.get("company"),
        }),
      });

      if (!response.ok) throw new Error("send_failed");

      setStatus("success");
      form.reset();
    } catch {
      setStatus("error");
    }
  }

  if (status === "success") {
    return (
      <p className="rounded-2xl border border-accent/30 bg-bg-elevated p-6 text-center leading-relaxed text-ink">
        Votre message a bien été envoyé. Nous vous répondrons dans les
        meilleurs délais.
      </p>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-5">
      {/* Honeypot anti-spam : champ invisible, jamais rempli par un humain */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor="company">Ne pas remplir ce champ</label>
        <input
          id="company"
          name="company"
          type="text"
          tabIndex={-1}
          autoComplete="off"
        />
      </div>

      <div>
        <label htmlFor="name" className="text-sm font-medium text-ink">
          Nom
        </label>
        <input
          id="name"
          name="name"
          type="text"
          required
          minLength={2}
          autoComplete="name"
          className={inputClasses}
          placeholder="Votre nom"
        />
      </div>

      <div>
        <label htmlFor="email" className="text-sm font-medium text-ink">
          Email
        </label>
        <input
          id="email"
          name="email"
          type="email"
          required
          autoComplete="email"
          className={inputClasses}
          placeholder="vous@exemple.com"
        />
      </div>

      <div>
        <label htmlFor="message" className="text-sm font-medium text-ink">
          Message
        </label>
        <textarea
          id="message"
          name="message"
          required
          minLength={10}
          rows={5}
          className={`${inputClasses} resize-none`}
          placeholder="Votre message"
        />
      </div>

      {status === "error" ? (
        <p role="alert" className="text-sm text-red-400">
          Une erreur est survenue. Vous pouvez aussi nous écrire directement à{" "}
          {site.contactEmail}.
        </p>
      ) : null}

      <Button
        type="submit"
        size="md"
        className="w-full"
        disabled={status === "loading"}
        aria-busy={status === "loading"}
      >
        {status === "loading" ? "Envoi en cours…" : "Envoyer le message"}
      </Button>
    </form>
  );
}
