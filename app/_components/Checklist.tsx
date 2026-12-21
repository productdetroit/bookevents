import styles from "../_styles/marketing.module.css";

/*
 * A buyer's checklist rather than a competitor table: we state what Book
 * Events does and let the merchant ask the same of anyone else. Naming
 * other apps would need hands-on verification first (BE-24).
 */
const QUESTIONS: { q: string; a: string }[] = [
  {
    q: "Does a family ticket take one place, or five?",
    a: "Five, or whatever you tell it that ticket consumes.",
  },
  {
    q: "Can one session be limited by more than one thing?",
    a: "Yes. As many limits as the session really has, and the tightest one wins.",
  },
  {
    q: "What happens when two people buy the last place at once?",
    a: "The first to checkout holds it. The second is told before paying.",
  },
  {
    q: "Does the scanner work with no signal?",
    a: "Yes, on any staff phone, all evening.",
  },
  {
    q: "Does every guest get their own ticket?",
    a: "Yes, with their own code and their own details.",
  },
  {
    q: "Can you sell to walk-ups on the phone you check guests in with?",
    a: "Yes. Their places are held while they pay through your Shopify checkout, and they are checked in when it clears.",
  },
  {
    q: "When you cancel a date, how many screens does it take to look after everyone?",
    a: "One.",
  },
];

export function Checklist() {
  return (
    <section id="compare" className={styles.section}>
      <p className={`${styles.eyebrow} ${styles.sectionHead}`}>
        Comparing apps
      </p>
      <h2 className={styles.featuresTitle}>
        Seven questions to ask any ticketing app.
      </h2>
      <p className={styles.featuresLede}>
        Plenty of Shopify apps will sell a ticket. Ask these before your first
        sold-out Saturday. We have put our answers next to them.
      </p>

      <dl className={styles.checklist}>
        {QUESTIONS.map((item) => (
          <div key={item.q} className={styles.checklistRow}>
            <dt className={styles.checklistQ}>{item.q}</dt>
            <dd className={styles.checklistA}>{item.a}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
