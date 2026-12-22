import type { MetadataRoute } from "next";
import { odkazy } from "./_web/menu";
import { WEB } from "./_web/seo";
import { zapisky } from "./_web/zapisky";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: WEB },
    ...odkazy.map((o) => ({ url: `${WEB}${o.href}` })),
    ...zapisky.map((z) => ({ url: `${WEB}/zapisky/${z.slug}`, lastModified: z.datum })),
  ];
}
