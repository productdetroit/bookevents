/**
 * The canonical origin, used for metadataBase, robots and the sitemap.
 *
 * It is the www host on purpose: the apex 308-redirects to www, so
 * declaring the apex anywhere would advertise a URL that immediately
 * redirects. If you ever flip the redirect to serve the apex instead,
 * change this one constant and everything follows.
 */
export const SITE_URL = "https://www.bookevents.app";

/** The Shopify App Store listing. Every install button points here. */
export const INSTALL_URL = "https://apps.shopify.com/book-events";

/** The working farm that helped shape Book Events. */
export const GOAT_LIFE_URL = "https://goatlife.farm";

/*
 * Root-relative so the same links work from /privacy; on the home page the
 * browser treats them as in-page jumps.
 */
export const NAV_LINKS = [
  { href: "/#challenges", label: "Why us" },
  { href: "/#how-it-works", label: "How it works" },
  { href: "/#features", label: "Features" },
  { href: "/demo", label: "Demo" },
  { href: "/#goat-life", label: "Goat Life" },
  { href: "/#roadmap", label: "Roadmap" },
  { href: "/#faq", label: "FAQ" },
] as const;
