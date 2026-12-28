import styles from "../_styles/marketing.module.css";

/*
 * The narrated product demo, also shared on its own at /demo (BE-222).
 * preload="none" keeps 37 MB off the home page until someone presses play.
 */
export function DemoVideo() {
  return (
    <section id="demo" className={`${styles.section} ${styles.demoSection}`}>
      <p className={`${styles.eyebrow} ${styles.sectionHead}`}>Demo</p>
      <h2 className={styles.featuresTitle}>See Book Events at work.</h2>
      <p className={styles.demoLede}>
        A five-minute tour: set up an event, let customers book it from a
        calendar on your store, fill the seats, and run the door.
      </p>
      <video
        className={styles.demoVideo}
        src="/media/full-demo.mp4"
        poster="/media/full-demo-poster.jpg"
        width={1920}
        height={1080}
        controls
        playsInline
        preload="none"
        aria-label="Book Events demo video, with narration"
      />
    </section>
  );
}
