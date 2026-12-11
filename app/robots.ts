import type { MetadataRoute } from "next";

import { FIRM } from "@/lib/firm";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/", disallow: ["/admin", "/api/"] },
    sitemap: `${FIRM.siteUrl}/sitemap.xml`,
  };
}
