"use client";

import { useCallback, useState } from "react";
import { Button } from "./Button";

interface BuyButtonProps {
  className?: string;
  size?: "lg" | "md" | "sm";
  variant?: "primary" | "secondary";
  children: React.ReactNode;
  /** Identifiant de l'emplacement du bouton, utile pour le contexte d'erreur. */
  location?: string;
}

/**
 * CTA d'achat unique pour tout le site : déclenche la création d'une session
 * Stripe Checkout côté serveur puis redirige vers la page de paiement
 * hébergée par Stripe (carte, Apple Pay, Google Pay selon la configuration
 * du compte Stripe).
 */
export function BuyButton({
  className,
  size = "lg",
  variant = "primary",
  children,
}: BuyButtonProps) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleClick = useCallback(async () => {
    if (loading) return;
    setLoading(true);
    setError(null);

    try {
      const response = await fetch("/api/checkout", { method: "POST" });
      const data: { url?: string; error?: string } = await response
        .json()
        .catch(() => ({}));

      if (!response.ok || !data.url) {
        throw new Error(data.error ?? "checkout_failed");
      }

      window.location.href = data.url;
    } catch {
      setError(
        "Le paiement n'a pas pu démarrer. Merci de réessayer dans un instant.",
      );
      setLoading(false);
    }
  }, [loading]);

  return (
    <div className="inline-flex flex-col items-center gap-2">
      <Button
        type="button"
        variant={variant}
        size={size}
        className={className}
        onClick={handleClick}
        disabled={loading}
        aria-busy={loading}
      >
        {loading ? "Redirection en cours…" : children}
      </Button>
      {error ? (
        <p role="alert" className="max-w-xs text-center text-sm text-red-400">
          {error}
        </p>
      ) : null}
    </div>
  );
}
