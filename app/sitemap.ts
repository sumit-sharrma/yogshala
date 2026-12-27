import type { MetadataRoute } from "next";
import { courses } from "@/data/courses";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://yogshala-theta.vercel.app";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: SITE_URL,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 1,
    },
    ...["/courses", ...courses.map(({ slug }) => `/courses/${slug}`)].map((path) => ({
      url: `${SITE_URL}${path}`,
      lastModified: new Date(),
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
    {
      url: `${SITE_URL}/thank-you`,
      lastModified: new Date(),
      changeFrequency: "yearly",
      priority: 0.1,
    },
  ];
}