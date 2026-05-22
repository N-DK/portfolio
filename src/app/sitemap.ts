import { absoluteUrl } from "@/lib/seo";
import { showcaseServices } from "@/services";
import type { MetadataRoute } from "next";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const showcases = await showcaseServices.getAll();
  const lastModified = new Date();

  return [
    {
      url: absoluteUrl("/"),
      lastModified,
      changeFrequency: "monthly",
      priority: 1,
      images: [absoluteUrl("/ava.jpg")],
    },
    ...showcases.map((showcase) => ({
      url: absoluteUrl(`/showcases/${showcase.slug}`),
      lastModified,
      changeFrequency: "monthly" as const,
      priority: 0.8,
      images: [absoluteUrl(showcase.coverImage)],
    })),
  ];
}
