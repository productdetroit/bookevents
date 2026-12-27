import styles from "../_styles/marketing.module.css";

/*
 * The whole journey in three lanes: the merchant's setup, the guest's
 * booking, and the day itself. Every step must describe code on
 * bookevents-app main (CLAUDE.md, BE-162). Checked 2026-12-21 against
 * app/catalogue (product and variants made for you), app/notifications
 * (ticket email with per-guest QR and PDF; reminders default to 7 days and
 * 1 day before) and app/checkin (offline scanner), and extensions/bookevents-pos
 * (door sales on Shopify POS, checked 2026-12-22).
 */
const LANES: { who: string; title: string; steps: { title: string; body: string }[] }[] = [
  {
    who: "You",
    title: "Set it up once",
    steps: [
      {
        title: "Install and pick a plan",
        body: "Add Book Events to your Shopify store.",
      },
      {
        title: "Create the event",
        body: "Title, description and photos. Book Events makes the Shopify product for you, so there is nothing to set up first.",
      },
      {
        title: "Add tickets",
        body: "Adult $85, Child $40, Family of five. Each ticket type becomes a variant with its own price.",
      },
      {
        title: "Add dates and limits",
        body: "Dates, times and capacity, plus any limits that tickets share: seats, staff, mats, animals.",
      },
      {
        title: "Switch on the booking widget",
        body: "One toggle in your theme editor. The date picker appears on the event's page.",
      },
    ],
  },
  {
    who: "Your guest",
    title: "Books and gets tickets",
    steps: [
      {
        title: "Picks a date and tickets",
        body: "On your store, seeing what is really left for each date.",
      },
      {
        title: "Pays in your checkout",
        body: "Your normal Shopify checkout, with the payment methods you already take.",
      },
      {
        title: "Gets their tickets by email",
        body: "From your shop name: a QR code for every guest in the party, the event's address and a PDF. They can send each friend their own ticket.",
      },
      {
        title: "Gets a reminder",
        body: "A week and a day before by default, with the same QR codes, so the newest email is the one to open at the gate.",
      },
    ],
  },
  {
    who: "On the day",
    title: "Arrives and walks in",
    steps: [
      {
        title: "Staff open the check-in app",
        body: "On any phone. Load the list once and it keeps working with no signal.",
      },
      {
        title: "Scan each guest",
        body: "The screen shows their name and ticket. A code that has already been used is flagged, and a guest who still owes a waiver can sign on the spot.",
      },
      {
        title: "Sell to walk-ups",
        body: "On Shopify POS, by cash or card. The places are held before you take payment, and the guest is checked in when the sale goes through.",
      },
    ],
  },
];

export function HowItWorks() {
  return (
    <section id="how-it-works" className={styles.section}>
      <p className={`${styles.eyebrow} ${styles.sectionHead}`}>How it works</p>
      <h2 className={styles.featuresTitle}>From a new event to a full gate.</h2>
      <p className={styles.featuresLede}>
        You set an event up once in Book Events. After that, guests book on
        your store, tickets arrive by email, and staff check people in from a
        phone.
      </p>

      <ol className={styles.flow}>
        {LANES.map((lane, laneIndex) => (
          <li key={lane.who} className={styles.lane}>
            <div className={styles.laneHead}>
              <span className={styles.laneWho}>{lane.who}</span>
              <h3 className={styles.laneTitle}>{lane.title}</h3>
            </div>
            <ol className={styles.steps}>
              {lane.steps.map((step, i) => (
                <li key={step.title} className={styles.step}>
                  <span className={styles.stepNum} aria-hidden="true">
                    {i + 1}
                  </span>
                  <div>
                    <p className={styles.stepTitle}>{step.title}</p>
                    <p className={styles.stepBody}>{step.body}</p>
                  </div>
                </li>
              ))}
            </ol>
            {laneIndex < LANES.length - 1 ? (
              <span className={styles.laneArrow} aria-hidden="true">
                &rarr;
              </span>
            ) : null}
          </li>
        ))}
      </ol>
    </section>
  );
}
