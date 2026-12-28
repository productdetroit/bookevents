import type { MetadataRoute } from "next";

import { SITE_URL } from "./_content";

/*
 * Served at /sitemap.xml, generated at build time.
 *
 * The home page, the demo, the privacy policy and the terms. Add each new route here.
 *
 * Deliberately no lastModified: the honest value is "when the copy last
 * changed", which nothing here tracks. Wiring it to new Date() would stamp
 * every build as a content change, which is worse than omitting it —
 * crawlers discount a lastModified that always says "just now".
 */
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: SITE_URL,
    },
    {
      url: `${SITE_URL}/demo`,
    },
    {
      url: `${SITE_URL}/privacy`,
    },
    {
      url: `${SITE_URL}/terms`,
    },
  ];
}
