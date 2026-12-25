import type { Metadata } from "next";

import { Mark } from "../_components/Mark";
import styles from "./demo.module.css";

/*
 * The full narrated demo, for sharing as a link (BE-212).
 *
 * Unlisted on purpose: nothing on the site links here, it is left out of
 * the sitemap, and it asks search engines not to index it. robots.txt must
 * keep allowing it, because a crawler that is blocked never sees noindex.
 */

const TITLE = "See Book Events at work";
const DESCRIPTION =
  "A four-minute tour: set up an event, sell the tickets, and check guests in at the door.";

export const metadata: Metadata = {
  title: `${TITLE} — Book Events`,
  description: DESCRIPTION,
  alternates: { canonical: "/demo" },
  robots: { index: false, follow: false },
  openGraph: {
    type: "website",
    siteName: "Book Events",
    title: TITLE,
    description: DESCRIPTION,
    url: "/demo",
    images: ["/opengraph-image"],
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
    images: ["/opengraph-image"],
  },
};

export default function DemoPage() {
  return (
    <main className={styles.page}>
      <a href="/" className={styles.brand}>
        <Mark size={28} />
        Book Events
      </a>
      <h1>{TITLE}</h1>
      <p className={styles.lede}>{DESCRIPTION}</p>
      <video
        className={styles.video}
        src="/media/full-demo.mp4"
        poster="/media/full-demo-poster.jpg"
        width={1920}
        height={1080}
        controls
        playsInline
        preload="metadata"
        aria-label="Book Events demo video, with narration"
      />
    </main>
  );
}
