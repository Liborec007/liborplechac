import type { MetadataRoute } from "next";
import { WEB } from "./_web/seo";

export default function robots(): MetadataRoute.Robots {
  return { rules: { userAgent: "*", allow: "/", disallow: "/api/" }, sitemap: `${WEB}/sitemap.xml` };
}
