import styles from "../_styles/marketing.module.css";

const COLUMNS: { heading: string; items: string[] }[] = [
  {
    heading: "Selling",
    items: [
      "Multiple ticket types per event, priced independently",
      "Add-ons such as a food box or a parking pass, sold with the ticket",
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
      "Buyers send each friend their own ticket",
      "Resend tickets, or re-issue one attendee's ticket",
      "Custom fields per event — ages, diets, experience",
      "Export a date's guest list as a spreadsheet",
    ],
  },
  {
    heading: "At the door",
    items: [
      "QR tickets by email and PDF, with the event's address",
      "Phone scanner with offline mode",
      "Double-scan prevention and reconciliation",
      "Walk-up sales on Shopify POS, from the same places as online",
    ],
  },
  {
    heading: "Waivers",
    items: [
      "Collect and store signed waivers, online before the day or at the gate",
      "One signature covers the buyer and their children; other adults get a link",
      "Reminders for guests who have not signed yet",
      "A first draft from AI to start from, for you and your lawyer to review",
    ],
  },
  {
    heading: "Calendar and promotion",
    items: [
      "A monthly event calendar for your store, or a list",
      "Shoppers subscribe to your events in their own calendar app",
      "Every date in your own calendar app, automatically",
      "A month of events as a picture to share, with optional AI artwork",
      "A ready-made post for a date that is filling slowly",
    ],
  },
  {
    heading: "Your brand",
    items: [
      "Tickets and emails carry your name, not ours",
      "Confirmations and reminders sent for you",
      "AI help writing event descriptions",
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
