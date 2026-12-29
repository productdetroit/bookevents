import styles from "../_styles/marketing.module.css";

const STAGES: { label: string; dot: string; items: string[] }[] = [
  {
    label: "Shipped",
    dot: "var(--field)",
    items: [
      "A limit for guests, staff, mats or kits, and what each ticket uses",
      "Recurring schedules and blackout dates",
      "Per-attendee QR tickets by email and PDF",
      "Offline scanning and reconciliation",
      "Door sales on Shopify POS",
      "Signed waivers, online and at the gate",
      "Add-ons at booking time",
      "Tickets buyers can send to each friend",
      "Storefront event calendar and calendar subscriptions",
      "Guest list export",
      "Theme blocks and a storefront that needs no setup",
    ],
  },
  {
    label: "Next",
    dot: "var(--ochre)",
    items: [
      "Limits shared between overlapping sessions",
      "Weather cancellation and bulk reschedule in one action",
      "Wallet passes",
      "Add, edit and transfer attendees by hand; import a list",
      "Notification copy you write yourself",
      "Store credit as a disruption option",
      "Calendar links in every ticket email",
      "Deposits with scheduled balance capture",
      "Waitlist backfill on cancellation",
      "SMS notifications",
    ],
  },
  {
    label: "Later",
    dot: "var(--sand)",
    items: [
      "Reserved seating and visual seat maps",
      "Multi-location and multi-venue operators",
      "Staff scheduling and per-guide assignment",
      "Klaviyo and Mailchimp attendee sync",
      "Public API",
    ],
  },
];

export function Roadmap() {
  return (
    <section id="roadmap" className={styles.section}>
      <p className={`${styles.eyebrow} ${styles.sectionHead}`}>Roadmap</p>
      <h2 className={styles.roadmapTitle}>What is here, and what is coming.</h2>

      <div className={styles.roadmapGrid}>
        {STAGES.map((stage) => (
          <div key={stage.label}>
            <h3 className={styles.stageHead}>
              <span
                className={styles.stageDot}
                style={{ background: stage.dot }}
              />
              <span className={styles.stageLabel}>{stage.label}</span>
            </h3>
            <ul className={styles.roadmapList}>
              {stage.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <p className={styles.roadmapNote}>
        Rentals, delivery date pickers, one-to-one appointments and dynamic
        pricing are deliberately not on this list. Other apps do those well.
      </p>
    </section>
  );
}
