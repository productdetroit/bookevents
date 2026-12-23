import styles from "../_styles/marketing.module.css";

/*
 * The problems an owner-operator already has, in their words, each
 * paired with what the app does about it today. Every answer here must
 * describe code on bookevents-app main (CLAUDE.md, BE-162); anything
 * still being built belongs on the roadmap instead.
 */
const CHALLENGES: { problem: string; detail: string; answer: string }[] = [
  {
    problem: "A family of five is five people.",
    detail:
      "If your ticketing counts a family ticket as one sale, it takes one place off the total. You find out at the door, with five guests and four chairs.",
    answer:
      "Each ticket type says what it uses. A family ticket takes five places, a private table takes eight seats and a member of kitchen staff.",
  },
  {
    problem: "Seats are rarely the only limit.",
    detail:
      "Goat yoga runs out of goats before it runs out of mats. A tour runs out of guides before it runs out of wagon seats. One number per session cannot say that.",
    answer:
      "Name every limit once: seats, staff, mats, kits, animals. Book Events holds the tightest one. Customers see how many tickets are left, never which limit is behind it.",
  },
  {
    problem: "Two people want the last place.",
    detail:
      "Busy dates sell out while people are still typing card numbers. Somebody ends up with a confirmation for a place that is already gone.",
    answer:
      "The first customer to reach checkout takes a timed hold on what they need. The second sees the truth before they pay.",
  },
  {
    problem: "There is no signal at the gate.",
    detail:
      "Farms, vineyards and trailheads are not built near phone masts. A scanner that needs the internet stops working where you need it most.",
    answer:
      "Load the list before you walk down and scan from any phone all evening. Double scans are caught, and everything reconciles when the phone finds a bar.",
  },
  {
    problem: "It rained.",
    detail:
      "Outdoor events get called off. Then you spend Sunday emailing forty people one at a time, working out who wants a new date and who wants their money back.",
    answer:
      "Cancel the date and look after every attendee in one pass: notify them, move them to another date of the same event, or refund them. Every action is logged.",
  },
  {
    problem: "Someone turns up without a ticket.",
    detail:
      "Walk-ups are money at the gate. Selling to them usually means a second device, a cash box, and a guess at how many places are really left.",
    answer:
      "Sell the ticket on Shopify POS, by cash or card. Book Events holds the places before you take payment, so the gate and your online store never sell the same one, and the guests are checked in when the sale goes through.",
  },
];

export function Challenges() {
  return (
    <section id="challenges" className={styles.section}>
      <p className={`${styles.eyebrow} ${styles.sectionHead}`}>
        Why experiences are different
      </p>
      <h2 className={styles.featuresTitle}>
        Selling the ticket is the easy part.
      </h2>
      <p className={styles.featuresLede}>
        If you run a farm, a studio, a winery or a tour, you already know
        where an event goes wrong. It is rarely the checkout. It is the
        evening itself, when the count in the app and the people at the gate
        do not agree.
      </p>

      <div className={styles.challengeGrid}>
        {CHALLENGES.map((item) => (
          <div key={item.problem} className={styles.challenge}>
            <h3 className={styles.challengeProblem}>{item.problem}</h3>
            <p className={styles.challengeDetail}>{item.detail}</p>
            <p className={styles.challengeAnswer}>
              <span className={styles.challengeLabel}>Book Events</span>
              {item.answer}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
