import Image from "next/image";

import { GOAT_LIFE_URL } from "../_content";
import styles from "../_styles/marketing.module.css";
import { PhotoFrame } from "./PhotoFrame";

/*
 * Book Events is built by Product Detroit. Goat Life Farm helped shape it
 * from real events. Keep this section to facts about what the farm needed
 * and what was built; no quotes, ratings or results presented as a
 * customer endorsement.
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
          <a href={GOAT_LIFE_URL} rel="noopener" className={styles.originLogo}>
            <Image
              src="/goat-life-logo.png"
              alt="Goat Life Farm"
              width={120}
              height={111}
            />
          </a>
          <p className={`${styles.eyebrow} ${styles.sectionHead}`}>
            Shaped with Goat Life Farm
          </p>
          <h2 className={styles.originTitle}>
            We built it with a working farm, because the farm's last app did
            not understand one.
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
              ticket is modelled as a unit of product inventory. So we built
              the one the farm needed, and worked through its real events
              with the farm while we did. What you sell and what it consumes are two
              different things, and only the second one is capacity.
            </p>
            <p>
              Every feature on this page was shaped by the farm's events first. If
              it holds up for a farm with families at every dinner, goats that
              need a rest and no bars at the gate, it will hold up for yours.
            </p>
            <p className={styles.originSignoff}>
              Built by Product Detroit. We answer on weekends.
            </p>
          </div>
        </div>

        <div className={styles.originAside}>
          <PhotoFrame
            src="/goat-life-barn.jpg"
            alt="The white barn at Goat Life Farm at sunset, with striped umbrellas and a wildflower meadow in front"
            note="Photograph: the barn at Goat Life Farm"
            position="30% 60%"
          />
          <p className={styles.originCaption}>
            The barn at Goat Life Farm, Oxford, Michigan.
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
