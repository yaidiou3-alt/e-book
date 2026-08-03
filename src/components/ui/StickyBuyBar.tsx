"use client";

import { useEffect, useState } from "react";
import { site } from "@/lib/config";
import { BuyButton } from "./BuyButton";

/**
 * Barre d'achat persistante, mobile uniquement, qui apparaît une fois que le
 * hero (et son propre CTA) a défilé hors de l'écran. Repose sur la sentinelle
 * `#hero-cta-sentinel` placée à la fin du composant Hero.
 */
export function StickyBuyBar() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const sentinel = document.getElementById("hero-cta-sentinel");
    if (!sentinel || typeof IntersectionObserver === "undefined") return;

    const observer = new IntersectionObserver(
      ([entry]) => setVisible(!entry.isIntersecting),
    );
    observer.observe(sentinel);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      aria-hidden={!visible}
      className={`fixed inset-x-0 bottom-0 z-40 border-t border-border bg-bg/95 backdrop-blur-md transition-transform duration-300 ease-out sm:hidden ${
        visible ? "translate-y-0" : "pointer-events-none translate-y-full"
      }`}
      style={{ paddingBottom: "env(safe-area-inset-bottom, 0px)" }}
    >
      <div className="flex items-center justify-between gap-4 px-5 py-3">
        <p className="truncate text-sm font-semibold text-ink">{site.name}</p>
        <BuyButton size="md" className="w-full max-w-[210px]">
          Obtenir mon exemplaire
        </BuyButton>
      </div>
    </div>
  );
}
