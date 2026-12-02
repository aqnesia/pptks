import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const terakhirDiubah = new Date();

  return [
    {
      url: "https://pptks.aqnesia.com/",
      lastModified: terakhirDiubah,
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: "https://pptks.aqnesia.com/kandidat",
      lastModified: terakhirDiubah,
      changeFrequency: "weekly",
      priority: 0.9,
    },
  ];
}
