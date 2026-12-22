import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: SITE_URL + "/",
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 1,
      images: [
        `${SITE_URL}/images/og-image.jpg`,
        `${SITE_URL}/images/hero.webp`,
        `${SITE_URL}/images/banya-zone.webp`,
      ],
    },
    { url: SITE_URL + "/oferta", lastModified: new Date(), changeFrequency: "yearly", priority: 0.3 },
    { url: SITE_URL + "/requisites", lastModified: new Date(), changeFrequency: "yearly", priority: 0.3 },
  ];
}
