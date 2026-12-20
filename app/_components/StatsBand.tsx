import styles from "../_styles/marketing.module.css";

const STATS = [
  {
    figure: "Per guest",
    body: "Every attendee gets their own ticket and code, not one code per order.",
  },
  {
    figure: "Offline",
    body: "Scan at the gate with no signal. Conflicts reconcile when the phone finds a bar again.",
  },
  {
    figure: "One pass",
    body: "Cancel a date and notify, move or refund every attendee from one screen.",
  },
  {
    figure: "Zero",
    body: "Oversells attributable to the capacity engine. Any oversell is a P0 bug and gets treated like one.",
  },
];

export function StatsBand() {
  return (
    <section className={styles.band}>
      <div className={styles.bandInner}>
        {STATS.map((stat) => (
          <div key={stat.figure}>
            <div className={styles.statFigure}>{stat.figure}</div>
            <p className={styles.statBody}>{stat.body}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
