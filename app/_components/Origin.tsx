import { GOAT_LIFE_URL } from "../_content";
import styles from "../_styles/marketing.module.css";
import { PhotoFrame } from "./PhotoFrame";

/*
 * Goat Life Farm is our reference and co-development customer. Any quote,
 * result figure or logo of theirs needs Joe's sign-off (and theirs) before
 * it is added here.
 */
const NEEDS: { need: string; built: string }[] = [
  {
    need: "Family tickets that count every person",
    built: "Ticket types that consume what they actually use",
  },
  {
    need: "Sessions limited by goats, mats and staff at once",
    built: "Several named limits per event, the tightest one held",
  },
  {
    need: "Check-in at a gate with no signal",
    built: "An offline scanner on any staff phone",
  },
  {
    need: "Rained-out dates without a weekend of emails",
    built: "Cancel a date and resolve every attendee in one pass",
  },
];

export function Origin() {
  return (
    <section id="goat-life" className={styles.section}>
      <div className={styles.origin}>
        <div>
          <p className={`${styles.eyebrow} ${styles.sectionHead}`}>
            Built with Goat Life Farm
          </p>
          <h2 className={styles.originTitle}>
            We built it alongside a working farm, because their last app
            did not understand one.
          </h2>
          <div className={styles.originBody}>
            <p>
              <a href={GOAT_LIFE_URL} rel="noopener">
                Goat Life Farm
              </a>{" "}
              sells goat yoga, workshops, farm tours and farm-to-table dinners
              from its Shopify store. They started on another Shopify
              ticketing app. It sold tickets. It did not see the farm: a
              family ticket took one seat off forty, every session had one
              number when the real limits were goats, mats and people, and the
              gate has no signal. Five people arrived. There were four chairs.
            </p>
            <p>
              That is not a bug in any one app. It is what happens when a
              ticket is modelled as a unit of product inventory. So instead of
              switching to the next app, Goat Life partnered with us to build
              the one they needed. What you sell and what it consumes are two
              different things, and only the second one is capacity.
            </p>
            <p>
              Every feature on this page was shaped by their events first. If
              it holds up for a farm with families at every dinner, goats that
              need a rest and no bars at the gate, it will hold up for yours.
            </p>
            <p className={styles.originSignoff}>
              Built in Detroit. We answer on weekends.
            </p>
          </div>
        </div>

        <div className={styles.originAside}>
          <PhotoFrame note="Photograph: the barn set for a farm-to-table dinner" />
          <p className={styles.originCaption}>
            Forty seats. Two kitchen staff. One evening.
          </p>
          <dl className={styles.needs}>
            <div className={styles.needsHead}>
              <dt>What the farm needed</dt>
              <dd>What we built</dd>
            </div>
            {NEEDS.map((row) => (
              <div key={row.need} className={styles.needsRow}>
                <dt>{row.need}</dt>
                <dd>{row.built}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
