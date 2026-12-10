import type { MetadataRoute } from "next";
import { services } from "@/lib/content";
import { posts } from "@/lib/posts";
import { site } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = ["", "/services", "/how-it-works", "/pricing", "/about", "/faq", "/blog", "/contact", "/privacy", "/terms"];
  const now = new Date();

  return [
    ...base.map((p) => ({
      url: site.url + p,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: p === "" ? 1 : p === "/contact" || p === "/services" ? 0.9 : 0.7,
    })),
    ...services.map((s) => ({
      url: site.url + "/services/" + s.slug,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.9,
    })),
    ...posts.map((p) => ({
      url: site.url + "/blog/" + p.slug,
      lastModified: new Date(p.date),
      changeFrequency: "yearly" as const,
      priority: 0.6,
    })),
  ];
}
