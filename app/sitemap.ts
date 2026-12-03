
import type { MetadataRoute } from "next";

const SITE_URL = "https://www.physioconnect.online";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: SITE_URL,
      lastModified: new Date("2026-12-03"),
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: `${SITE_URL}/privacy`,
      lastModified: new Date("2026-12-03"),
      changeFrequency: "yearly",
      priority: 0.3,
    },
  ];
}
