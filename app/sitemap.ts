import type { MetadataRoute } from "next";
import { workshopConfig } from "@/config/workshop";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = workshopConfig.brand.siteUrl;
  const lastModified = new Date("2026-11-26");

  return [
    {
      url: baseUrl,
      lastModified,
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: `${baseUrl}/contact`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${baseUrl}/privacy`,
      lastModified,
      changeFrequency: "yearly",
      priority: 0.3,
    },
    {
      url: `${baseUrl}/terms`,
      lastModified,
      changeFrequency: "yearly",
      priority: 0.3,
    },
  ];
}
