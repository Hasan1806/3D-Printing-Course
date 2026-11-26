import type { MetadataRoute } from "next";
import { workshopConfig } from "@/config/workshop";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
    },
    sitemap: `${workshopConfig.brand.siteUrl}/sitemap.xml`,
  };
}
