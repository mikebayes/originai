import type { MetadataRoute } from "next";
import { IS_PRODUCTION } from "@/lib/env";

const BASE_URL = "https://www.originai.ca";

/**
 * robots.txt for /robots.txt. Next.js generates the plain-text file from
 * the object returned here.
 *
 * Production: allow everything except /api/, and reference the sitemap.
 * /api/ is disallowed because app/api/contact/route.ts is a POST-only
 * endpoint with no crawlable content.
 *
 * Preview and local builds: disallow everything. Preview deployments
 * also carry a noindex robots meta tag (set in app/layout.tsx), which
 * is the directive that actually keeps a URL out of the index. The
 * disallow here is a second line of defence against crawling, and it
 * keeps the production sitemap from being advertised on a preview host.
 */
export default function robots(): MetadataRoute.Robots {
  if (!IS_PRODUCTION) {
    return {
      rules: [{ userAgent: "*", disallow: "/" }],
    };
  }

  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/api/"],
      },
    ],
    sitemap: `${BASE_URL}/sitemap.xml`,
  };
}
