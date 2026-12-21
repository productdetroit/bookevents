import styles from "../_styles/marketing.module.css";

const COLUMNS: { heading: string; items: string[] }[] = [
  {
    heading: "Selling",
    items: [
      "Multiple ticket types per event, priced independently",
      "Recurring and seasonal schedules with blackout dates",
      "Real-time sell-out on the storefront",
      "Booking widget with a date calendar, as a theme app block",
    ],
  },
  {
    heading: "Attendees",
    items: [
      "Details captured per attendee, not per order",
      "One ticket per person, not per receipt",
      "Resend tickets, or re-issue one attendee's ticket",
      "Custom fields per event — ages, diets, experience",
    ],
  },
  {
    heading: "At the door",
    items: [
      "QR tickets by email and PDF",
      "Phone scanner with offline mode",
      "Double-scan prevention and reconciliation",
      "Walk-up sales on the same phone, paid through Shopify Checkout",
    ],
  },
  {
    heading: "Your brand",
    items: [
      "Tickets and emails carry your name, not ours",
      "Confirmations and reminders sent for you",
      "Built on theme app blocks, so themes can change",
    ],
  },
];

export function Features() {
  return (
    <section id="features" className={styles.section}>
      <p className={`${styles.eyebrow} ${styles.sectionHead}`}>
        What it does
      </p>
      <h2 className={styles.featuresTitle}>
        The unglamorous parts, done properly.
      </h2>
      <p className={styles.featuresLede}>
        Every feature below works in the app today. Anything still being
        built is on the roadmap, not here.
      </p>

      <div className={styles.featureGrid}>
        {COLUMNS.map((column) => (
          <div key={column.heading}>
            <h3 className={styles.featureHeading}>{column.heading}</h3>
            <ul className={styles.list}>
              {column.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
