import type { Metadata } from "next";
import { site } from "./site";

export function pageMeta(title: string, description: string, path: string): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title: title + " | " + site.name,
      description,
      url: site.url + path,
      siteName: site.name,
      type: "website",
    },
    twitter: { card: "summary_large_image", title: title + " | " + site.name, description },
  };
}
