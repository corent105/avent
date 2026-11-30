import type { MetadataRoute } from "next";

// Lien privé : on bloque tous les robots d'indexation.
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", disallow: "/" },
  };
}
