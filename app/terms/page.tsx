import type { Metadata } from "next";

import { SiteFooter } from "../_components/SiteFooter";
import styles from "../privacy/privacy.module.css";

/*
 * Merchant terms for the Book Events Shopify app, including the data
 * processing terms Shopify's protected customer data review asks for
 * ("privacy and data protection agreements with your merchants", BE-121).
 *
 * Keep the processing terms consistent with /privacy and with what
 * bookevents-app main ships. No prices or fee claims here: plans and fees
 * are shown in Shopify when a merchant installs or changes plan.
 */

const UPDATED = "December 21, 2026";
const CONTACT = "privacy@bookevents.app";
const SUPPORT = "hello@bookevents.app";

export const metadata: Metadata = {
  title: "Terms of service — Book Events",
  description:
    "The terms for merchants who install the Book Events Shopify app, including how we process their customers' personal data on their behalf.",
  alternates: { canonical: "/terms" },
};

export default function TermsPage() {
  return (
    <>
      <main className={styles.page}>
        <a href="/" className={styles.back}>
          ← Book Events
        </a>
        <h1>Terms of service</h1>
        <p className={styles.updated}>Last updated {UPDATED}</p>

        <p>
          These terms are an agreement between Product Detroit LLC, a Michigan
          limited liability company (&quot;we&quot;, &quot;us&quot;), and the
          business that installs the Book Events app on its Shopify store
          (&quot;you&quot;). By installing or using the app you accept these
          terms. They sit alongside Shopify&apos;s own terms, which also apply
          to your use of Shopify and its App Store.
        </p>

        <h2>1. The service</h2>
        <p>
          Book Events lets you sell tickets for events and experiences through
          your Shopify store, hold capacity, send ticket and reminder emails,
          and check guests in. If you use waivers, you also accept separate
          waiver terms in the app, and those apply where the two differ. We may
          improve or change features over time. If
          we remove something you rely on, we will tell you in advance where
          we reasonably can.
        </p>

        <h2>2. Your account and responsibilities</h2>
        <ul>
          <li>
            You are responsible for your events, prices, refunds and the
            information you give your customers, and for following the laws
            that apply to your business.
          </li>
          <li>
            You decide which questions to ask attendees. Only ask for what you
            need, and tell your customers how you use it in your own privacy
            policy.
          </li>
          <li>
            Keep your Shopify staff accounts secure, and only give app access
            to people who need it.
          </li>
          <li>
            Do not use the app for anything unlawful, to send spam, or to try
            to break or probe its security.
          </li>
        </ul>

        <h2>3. Fees and billing</h2>
        <p>
          Any fees are shown in Shopify before you approve them, and are
          billed by Shopify on your Shopify invoice. Payments from your
          customers go through Shopify Checkout; we never handle them. If we
          change a fee, we will tell you at least 30 days in advance and you
          can uninstall before the change applies.
        </p>

        <h2>4. Data processing terms</h2>
        <p>
          This section is our data processing agreement with you. It applies
          to personal data about your customers and guests that we process
          through the app (&quot;customer personal data&quot;): buyer email
          addresses and order numbers, attendee answers you choose to collect,
          booking, ticket and check-in records, signed waivers if you collect
          them, and records of emails we send for you. Our <a href="/privacy">privacy policy</a> describes this
          data in more detail.
        </p>
        <h3>Roles and instructions</h3>
        <ul>
          <li>
            You are the controller of customer personal data and we are your
            processor (or service provider, under US state privacy laws).
          </li>
          <li>
            We process customer personal data only to provide the app to you,
            following these terms and the settings you choose in the app,
            which together are your instructions. We do not sell or share it,
            use it for advertising, or combine it with data from other
            merchants.
          </li>
        </ul>
        <h3>Confidentiality and security</h3>
        <ul>
          <li>
            Only people who need access to run the service can reach customer
            personal data, and they are bound to keep it confidential.
          </li>
          <li>
            We protect it with appropriate technical and organisational
            measures, including encryption in transit and at rest, separation
            of each shop&apos;s data, two-step sign-in on every account with
            production access, and a log of access to customer personal data.
          </li>
        </ul>
        <h3>Sub-processors</h3>
        <ul>
          <li>
            You authorise us to use the sub-processors listed in our privacy
            policy. We hold each one to data protection terms at least as
            protective as these.
          </li>
          <li>
            We will update that list at least 14 days before adding or
            replacing a sub-processor. If you object, you may uninstall the
            app before the change.
          </li>
        </ul>
        <h3>Helping you with requests</h3>
        <ul>
          <li>
            We act on Shopify&apos;s customer data requests and customer
            erasure requests for your shop automatically, and will reasonably
            help you answer any other request from a customer or a regulator.
            Signed waivers are the exception: we keep them after an erasure
            request, because you may need them if there is a claim.
          </li>
          <li>
            If a customer contacts us directly, we will refer them to you.
          </li>
        </ul>
        <h3>Security incidents</h3>
        <p>
          If we become aware of a breach of security that affects your
          customer personal data, we will notify you without undue delay, and
          within 72 hours of confirming it. We will tell you what we know,
          what we are doing about it, and help you meet any duty you have to
          notify others.
        </p>
        <h3>Transfers</h3>
        <p>
          Customer personal data is stored and processed in the United States.
          Where the law requires a transfer mechanism, such as the EU Standard
          Contractual Clauses, we will put one in place with you on request.
        </p>
        <h3>Deletion</h3>
        <p>
          When you uninstall the app, Shopify sends us a deletion request about
          48 hours later, and we then permanently erase all data we hold for
          your shop. If you have signed waivers, we first email the store owner
          a link to download them, and erase everything 28 days after you
          uninstall. You can download each date's attendee list as a CSV file before
          uninstalling.
        </p>
        <h3>Information</h3>
        <p>
          We will answer reasonable questions about how we protect customer
          personal data, and provide information you need to show that you
          comply with data protection law. Write to{" "}
          <a href={`mailto:${CONTACT}`}>{CONTACT}</a>.
        </p>

        <h2>5. Your content</h2>
        <p>
          You own your events, descriptions, images and data. You give us
          permission to host and process them only as needed to run the app
          for you.
        </p>

        <h2>6. Availability and support</h2>
        <p>
          We work to keep the app available and fix problems quickly, but we
          cannot promise it will be uninterrupted or error-free. Get help at{" "}
          <a href={`mailto:${SUPPORT}`}>{SUPPORT}</a>.
        </p>

        <h2>7. Disclaimers and liability</h2>
        <p>
          Except as stated in these terms, the app is provided &quot;as
          is&quot;. To the extent the law allows, neither of us is liable for
          indirect or consequential losses, and our total liability to you
          under these terms is limited to the fees you paid us in the 12
          months before the claim. Nothing here limits liability that cannot
          be limited by law.
        </p>

        <h2>8. Ending the agreement</h2>
        <p>
          You can stop at any time by uninstalling the app. We may suspend or
          end your access if you seriously break these terms, with notice
          where we reasonably can. Section 4 continues to apply until your
          data is deleted.
        </p>

        <h2>9. Changes and law</h2>
        <p>
          If we change these terms, we will update the date above and tell you
          about significant changes in the app or by email before they take
          effect. Michigan law governs these terms.
        </p>

        <h2>Contact</h2>
        <p>
          Product Detroit LLC
          <br />
          c/o United States Corporation Agents, Inc.
          <br />
          336 W. First Street, Suite 113
          <br />
          Flint, MI 48502, United States
          <br />
          <a href={`mailto:${SUPPORT}`}>{SUPPORT}</a>
        </p>
      </main>
      <SiteFooter />
    </>
  );
}
