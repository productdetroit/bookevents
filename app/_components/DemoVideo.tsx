import styles from "../_styles/marketing.module.css";

/*
 * The two-minute promo (BE-223), with a link to the full narrated demo at
 * /demo (BE-224). preload="none" keeps 24 MB off the home page until someone presses play.
 */
export function DemoVideo() {
  return (
    <section id="demo" className={`${styles.section} ${styles.demoSection}`}>
      <p className={`${styles.eyebrow} ${styles.sectionHead}`}>Demo</p>
      <h2 className={styles.featuresTitle}>See Book Events at work.</h2>
      <p className={styles.demoLede}>
        Two minutes on what changes when your store counts the chairs you
        really have.
      </p>
      <video
        className={styles.demoVideo}
        src="/media/promo.mp4"
        poster="/media/promo-poster.jpg"
        width={1920}
        height={1080}
        controls
        playsInline
        preload="none"
        aria-label="Book Events in two minutes, with narration"
      />
      <a href="/demo" className={`${styles.btnGhost} ${styles.demoMore}`}>
        Watch the full five-minute demo
      </a>
    </section>
  );
}
