import type { MetadataRoute } from "next";
import { site } from "@/lib/config";

const routes = [
  { path: "", priority: 1, changeFrequency: "weekly" as const },
  { path: "/contact", priority: 0.4, changeFrequency: "yearly" as const },
  { path: "/mentions-legales", priority: 0.2, changeFrequency: "yearly" as const },
  {
    path: "/politique-de-confidentialite",
    priority: 0.2,
    changeFrequency: "yearly" as const,
  },
  { path: "/cgv", priority: 0.2, changeFrequency: "yearly" as const },
];

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();

  return routes.map(({ path, priority, changeFrequency }) => ({
    url: `${site.url}${path}`,
    lastModified,
    changeFrequency,
    priority,
  }));
}
