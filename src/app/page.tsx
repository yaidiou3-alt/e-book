import type { Metadata } from "next";
import { product, site } from "@/lib/config";
import { Hero } from "@/components/sections/Hero";
import { ProblemSection } from "@/components/sections/ProblemSection";
import { SolutionSection } from "@/components/sections/SolutionSection";
import { PartsGrid } from "@/components/sections/PartsGrid";
import { BenefitsSection } from "@/components/sections/BenefitsSection";
import { TimelineSection } from "@/components/sections/TimelineSection";
import { FaqSection } from "@/components/sections/FaqSection";
import { FinalCta } from "@/components/sections/FinalCta";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

const productJsonLd = {
  "@context": "https://schema.org",
  "@type": "Product",
  name: product.stripeProductName,
  description: site.description,
  image: `${site.url}/opengraph-image`,
  brand: { "@type": "Brand", name: site.name },
  offers: {
    "@type": "Offer",
    url: site.url,
    priceCurrency: product.currency.toUpperCase(),
    price: product.priceEur.toFixed(2),
    availability: "https://schema.org/InStock",
    itemCondition: "https://schema.org/NewCondition",
  },
};

export default function Home() {
  return (
    <>
      <Hero />
      <ProblemSection />
      <SolutionSection />
      <PartsGrid />
      <BenefitsSection />
      <TimelineSection />
      <FaqSection />
      <FinalCta />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(productJsonLd) }}
      />
    </>
  );
}
