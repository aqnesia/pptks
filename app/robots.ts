import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: ["/", "/kandidat"],
        disallow: ["/api/"],
      },
    ],
    sitemap: "https://pptks.aqnesia.com/sitemap.xml",
  };
}
