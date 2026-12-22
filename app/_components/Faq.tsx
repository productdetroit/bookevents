import styles from "../_styles/marketing.module.css";

const QUESTIONS: { q: string; a: string }[] = [
  {
    q: "Will this work with my theme?",
    a: "Yes. Everything on the storefront is a theme app block or app extension, so you place it from the theme editor. No code, no developer, and it survives a theme change.",
  },
  {
    q: "What happens if two people check out at once?",
    a: "The first to reach checkout takes a timed hold on the capacity they need. The second sees the truth immediately. Nobody gets a confirmation for a place that is gone.",
  },
  {
    q: "Do I need signal at the gate?",
    a: "No. Load the attendee list before you walk down, scan offline all evening, and the phone reconciles when it finds a bar again. Double scans are caught either way. Selling to walk-ups on Shopify POS does need a signal, because the places are held before you take payment.",
  },
  {
    q: "Can I move an event when it rains?",
    a: "Cancel one date and resolve every attendee in one pass: notify them, let them move to another date of the same event, or refund. Moving the whole date at once, and store credit, are on the roadmap. Every action is logged.",
  },
  {
    q: "We already sell tickets with another app. Why switch?",
    a: "If every ticket you sell is one person against one limit, you may not need to. Switch when a ticket stands for more than one guest, when a session runs out of something other than seats, or when your gate has no signal. That was Goat Life Farm on its previous app, and it is the farm we built this with.",
  },
  {
    q: "What are you not good at?",
    a: "Arena and concert selling, conference agendas, equipment rental, and one-to-one appointments. If that is your business, another app in the category will serve you better.",
  },
];

export function Faq() {
  return (
    <section id="faq" className={styles.section}>
      <p className={`${styles.eyebrow} ${styles.sectionHead}`}>Questions</p>
      <div className={styles.faqGrid}>
        {QUESTIONS.map((item) => (
          <div key={item.q}>
            <h3 className={styles.faqQuestion}>{item.q}</h3>
            <p className={styles.faqAnswer}>{item.a}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
