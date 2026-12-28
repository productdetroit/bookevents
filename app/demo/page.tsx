import type { Metadata } from "next";

import { Mark } from "../_components/Mark";
import { SiteFooter } from "../_components/SiteFooter";
import styles from "./demo.module.css";

/*
 * The full narrated demo (BE-212). The home page shows the shorter promo
 * and links here (DemoVideo.tsx, BE-224).
 */

const TITLE = "See Book Events at work";
const DESCRIPTION =
  "A five-minute tour: set up an event, let customers book it, fill the seats, and run the door.";

export const metadata: Metadata = {
  title: `${TITLE} — Book Events`,
  description: DESCRIPTION,
  alternates: { canonical: "/demo" },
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
    <>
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
      <SiteFooter />
    </>
  );
}
