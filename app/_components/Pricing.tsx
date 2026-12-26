import { INSTALL_URL } from "../_content";
import styles from "../_styles/marketing.module.css";

type Plan = {
  name: string;
  for: string;
  amount: string;
  rate: string;
  points: string[];
  cta: string;
  featured?: boolean;
};

const PLANS: Plan[] = [
  {
    name: "Free",
    for: "For getting your first season online.",
    amount: "$0",
    rate: "plus 1.5% of booking revenue",
    points: [
      "Every feature except waivers",
      "Unlimited events, occurrences and tickets",
      "No monthly fee, so an empty month bills nothing",
      "Tickets refunded in the same billing cycle are not billed",
    ],
    cta: "Install free",
  },
  {
    name: "Standard",
    for: "For a calendar that runs all season.",
    amount: "$19",
    rate: "plus 0.75% of booking revenue",
    points: [
      "The same features as Free, at half the rate",
      "Worth moving to above roughly $2,500 a month in bookings",
      "Tickets refunded in the same billing cycle are not billed",
    ],
    cta: "Start on Standard",
    featured: true,
  },
  {
    name: "Standard + Waivers",
    for: "For events that need a signature.",
    amount: "$29",
    rate: "plus 0.75% of booking revenue",
    points: [
      "Everything in Standard, plus waivers",
      "Collect and store signed waivers, online or at the gate",
      "No limit on signatures and no fee per signature",
    ],
    cta: "Start with waivers",
  },
  {
    name: "Unlimited",
    for: "For high volume, with nothing on top.",
    amount: "$199",
    rate: "no usage fee, whatever you sell",
    points: [
      "Every feature, waivers included",
      "No percentage of booking revenue at all",
      "Worth moving to above roughly $24,000 a month in bookings",
      "A flat monthly price you can plan the season around",
    ],
    cta: "Start on Unlimited",
  },
];

export function Pricing() {
  return (
    <section id="pricing" className={styles.section}>
      <p className={`${styles.eyebrow} ${styles.sectionHead}`}>Pricing</p>
      <div className={styles.pricingHead}>
        <h2 className={styles.pricingTitle}>
          Free to install. You pay when you sell.
        </h2>
        <p className={styles.pricingLede}>
          Every plan has the same features, except waivers. Start on Free with
          no monthly fee at all, and move up when you need waivers or your volume
          makes a lower rate worth it. On Free, an off month costs nothing.
        </p>
      </div>

      <div className={styles.plans}>
        {PLANS.map((plan) => (
          <div
            key={plan.name}
            className={plan.featured ? styles.planFeatured : styles.plan}
          >
            {plan.featured ? (
              <span className={styles.planFlag}>Most venues</span>
            ) : null}
            <h3 className={styles.planName}>{plan.name}</h3>
            <p className={styles.planFor}>{plan.for}</p>
            <p className={styles.planPrice}>
              <span className={styles.planAmount}>{plan.amount}</span>
              <span className={styles.planPer}>/ month</span>
            </p>
            <p className={styles.planRate}>{plan.rate}</p>
            <ul className={styles.planList}>
              {plan.points.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
            <a
              href={INSTALL_URL}
              className={
                plan.featured ? styles.btnBlockPrimary : styles.btnBlockGhost
              }
            >
              {plan.cta}
            </a>
          </div>
        ))}
      </div>

      <p className={styles.finePrint}>
        Booking revenue means the ticket revenue you actually captured, less refunds made in the same billing cycle,
        excluding shipping and tax. There is no per-ticket fee on any plan.
        Waivers are the only feature that depends on your plan. You choose and change your plan
        on Shopify&rsquo;s own plan page, and every charge appears on your
        Shopify bill. Development stores are free on every plan. Prices are in
        US dollars; revenue in another currency is converted at the European
        Central Bank&rsquo;s daily reference rate.
      </p>
    </section>
  );
}
