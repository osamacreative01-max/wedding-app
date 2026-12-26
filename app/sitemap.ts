import type { MetadataRoute } from "next";
import { site, themes } from "@/lib/site";

export const dynamic = "force-static";
/** Stays empty until site.url is filled in, because a sitemap needs full addresses. */
export default function sitemap(): MetadataRoute.Sitemap {
  return site.url ? ["/", ...themes.map((t) => `/themes/${t.id}/`)].map((p) => ({ url: site.url + p })) : [];
}
