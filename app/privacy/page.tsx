import type { Metadata } from "next";

import { SiteFooter } from "../_components/SiteFooter";
import styles from "./privacy.module.css";

/*
 * Privacy policy for the Book Events Shopify app and this site (BE-121).
 *
 * Every statement here must match what bookevents-app main actually does,
 * the same rule as the feature copy (BE-162). The data the app holds about a
 * shopper is listed in bookevents-app app/privacy/compliance.server.ts; if
 * that list or the sub-processors change, change this page in the same
 * release and bump UPDATED.
 */

const UPDATED = "December 26, 2026";
const CONTACT = "privacy@bookevents.app";

export const metadata: Metadata = {
  title: "Privacy policy — Book Events",
  description:
    "What personal information the Book Events Shopify app and bookevents.app collect, why, who processes it, and how to have it deleted.",
  alternates: { canonical: "/privacy" },
};

function Mail() {
  return <a href={`mailto:${CONTACT}`}>{CONTACT}</a>;
}

export default function PrivacyPage() {
  return (
    <>
      <main className={styles.page}>
        <a href="/" className={styles.back}>
          ← Book Events
        </a>
        <h1>Privacy policy</h1>
        <p className={styles.updated}>Last updated {UPDATED}</p>

        <p>
          Book Events is a Shopify app that lets merchants sell tickets for
          events and experiences, manage capacity, send ticket and reminder
          emails, and check guests in. It is made by Product Detroit LLC, a
          Michigan limited liability company (&quot;we&quot;, &quot;us&quot;).
          This policy explains what personal information we handle through the
          app and through this website, why, who helps us process it, and how
          to have it removed.
        </p>

        <h2>Our role</h2>
        <p>
          For information about a merchant&apos;s customers and guests, the
          merchant is in charge (the &quot;controller&quot;) and we process it
          only to provide the app to that merchant (we are their
          &quot;processor&quot;). If you bought a ticket from a shop that uses
          Book Events, that shop&apos;s own privacy policy applies to you, and
          the shop is the first place to go with a request. We will help the
          shop answer it.
        </p>
        <p>
          For information about merchants using the app, and about visitors to
          bookevents.app, we are the controller. Our{" "}
          <a href="/terms">terms of service</a> include the data processing
          terms between us and merchants.
        </p>

        <h2>Information we collect</h2>

        <h3>From merchants who install the app</h3>
        <ul>
          <li>
            Shop details from Shopify: shop name, myshopify domain, plan and
            app subscription status.
          </li>
          <li>
            The name and email address of the staff member who opens the app,
            which Shopify provides when they sign in, and the store
            owner&apos;s email address, which we keep so we can send the owner
            copies of signed waivers.
          </li>
          <li>
            Everything the merchant sets up in the app: events, schedules,
            ticket types, capacity limits, questions to ask attendees,
            notification settings, and the names they give paired check-in
            phones.
          </li>
          <li>
            If the merchant uses the optional &quot;write a description&quot;
            helper, the event details they submit with it, and a record of each
            request (feature, model, token counts, time taken). The same goes
            for the event summary they submit for a first draft of a waiver. To
            fill in the blanks in that draft, we read the shop&apos;s name and
            billing address from Shopify. We do not store the address or send
            it to the AI provider; we keep only what the merchant saves in the
            waiver.
          </li>
          <li>
            If the merchant uses waivers, the wording they write, and which
            staff member accepted our waiver terms and when.
          </li>
        </ul>

        <h3>About the merchant&apos;s customers and guests</h3>
        <ul>
          <li>
            The buyer&apos;s email address and order number, read from the
            Shopify order when a ticket is purchased.
          </li>
          <li>
            Answers to the attendee questions the merchant chooses to ask, such
            as a guest&apos;s name, age or dietary needs. The merchant decides
            which questions to ask; the app does not ask any by default.
          </li>
          <li>
            Booking, ticket and check-in records: which tickets were bought for
            which date, and when each ticket was scanned at the door.
          </li>
          <li>
            If the merchant asks guests to sign a waiver: the guest&apos;s
            name, the signer&apos;s name and email address, whether they sign
            for themselves or as a parent or guardian, the wording and
            statements they agreed to, when and how they signed, the address
            the signing link was sent to, and the signer&apos;s IP address and
            browser type.
          </li>
          <li>
            A record of each email we sent for the merchant (recipient address,
            type, time and delivery status).
          </li>
        </ul>
        <p>
          We do not receive or store payment card details. Payment is handled
          entirely by Shopify Checkout. We do not use guests&apos; information
          for advertising, and we do not sell or share it with anyone for their
          own purposes.
        </p>

        <h3>From visitors to bookevents.app</h3>
        <p>
          This website uses Google Analytics to understand how many people
          visit and which pages they read. It is off until you choose
          &quot;Accept&quot; on the cookie banner; if you decline, no analytics
          cookies are set. Your choice is stored in your browser&apos;s local
          storage, not in a cookie. Our hosting provider also keeps short-lived
          server logs, including IP addresses, for security and
          troubleshooting.
        </p>

        <h2>How we use it</h2>
        <ul>
          <li>
            To run the app for the merchant: sell tickets against real
            capacity, issue tickets, check guests in, and handle refunds and
            changes.
          </li>
          <li>
            To send the emails the merchant has turned on: the &quot;your
            tickets&quot; email after purchase and reminder emails before the
            event. These come from the merchant&apos;s shop name.
          </li>
          <li>
            To collect and store signed waivers for the merchant, email signers
            their copy, and give the merchant copies in the app and by daily
            email.
          </li>
          <li>
            To answer Shopify privacy requests on the merchant&apos;s behalf
            (see below).
          </li>
          <li>
            To provide support, keep the service secure, and fix problems.
          </li>
          <li>
            To bill merchants through Shopify&apos;s Billing API when paid
            plans are introduced. We never handle money directly.
          </li>
        </ul>

        <h2>Who processes it for us</h2>
        <p>
          We use these service providers. Each one processes data only to
          provide its service to us.
        </p>
        <table>
          <thead>
            <tr>
              <th>Provider</th>
              <th>What it does</th>
              <th>Location</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Shopify</td>
              <td>Platform the app runs on; checkout, orders and billing</td>
              <td>Canada, United States and others</td>
            </tr>
            <tr>
              <td>Vercel</td>
              <td>Hosts the app and this website</td>
              <td>United States</td>
            </tr>
            <tr>
              <td>Neon</td>
              <td>Database</td>
              <td>United States</td>
            </tr>
            <tr>
              <td>Inngest</td>
              <td>Runs scheduled and background jobs</td>
              <td>United States</td>
            </tr>
            <tr>
              <td>Resend</td>
              <td>Sends ticket, reminder and waiver emails</td>
              <td>United States</td>
            </tr>
            <tr>
              <td>Anthropic (via Vercel AI Gateway)</td>
              <td>
                Writes event descriptions and first drafts of waivers when a
                merchant uses those helpers. Receives event details and the
                merchant&apos;s own summary only, never customer or guest
                data.
              </td>
              <td>United States</td>
            </tr>
            <tr>
              <td>
                Black Forest Labs, with Google as backup (via Vercel AI
                Gateway)
              </td>
              <td>
                Paints decorative artwork for a merchant&apos;s shareable
                calendar image when they use that helper. Receives the month,
                the merchant&apos;s style words, the type of business and the
                names of that month&apos;s events only, never the store&apos;s
                location or any customer or guest data.
              </td>
              <td>Germany, United States</td>
            </tr>
            <tr>
              <td>Google Analytics</td>
              <td>Website visit statistics, only after consent</td>
              <td>United States</td>
            </tr>
          </tbody>
        </table>
        <p>
          If you are outside the United States, your information is
          transferred to and stored in the United States.
        </p>

        <h2>How long we keep it</h2>
        <ul>
          <li>
            We keep a shop&apos;s data while the app is installed. When a
            merchant uninstalls, Shopify sends us a deletion request about 48
            hours later, and we then permanently erase everything we hold for
            that shop. If the shop has signed waivers, we first email the store
            owner a link to download them, and erase everything 28 days after
            the uninstall.
          </li>
          <li>
            When a merchant asks Shopify to erase a customer, we delete that
            customer&apos;s email address, attendee answers and email records
            from the shop&apos;s bookings. Anonymous counts (how many tickets
            were sold and scanned) stay, so the shop&apos;s records still add
            up. A signed waiver also stays, with the details listed above,
            because the merchant may need it if there is a legal claim. It is
            erased with the rest of the shop&apos;s data after an uninstall.
          </li>
          <li>Server logs are kept for a short period by Vercel.</li>
        </ul>

        <h2>Your rights and requests</h2>
        <p>
          Depending on where you live, you may have the right to see, correct,
          delete or export your personal information, or to object to how it is
          used.
        </p>
        <ul>
          <li>
            <strong>Guests and shoppers:</strong> contact the shop you bought
            from. When a shop asks Shopify for your data or for its deletion,
            Shopify passes the request to us automatically: we send your data
            to the shop owner, or erase it, as asked (signed waivers are kept,
            as explained above). You can also write to us
            at <Mail /> and we will work with the shop.
          </li>
          <li>
            <strong>Merchants and website visitors:</strong> email <Mail />.
          </li>
        </ul>
        <p>
          We will answer within 30 days. We will not treat you differently for
          making a request.
        </p>

        <h2>Security</h2>
        <p>
          Data is encrypted in transit and at rest. Each shop&apos;s data is
          kept separate from every other shop&apos;s. Access to production
          systems is limited to the people who run the service, and every
          account with that access uses two-step sign-in. We keep a log of each
          time customer or guest information is viewed, downloaded or exported. If we learn of a
          breach that affects your information, we will notify the affected
          merchants and, where the law requires, the authorities and the people
          affected.
        </p>

        <h2>Children</h2>
        <p>
          The app is for businesses. We do not knowingly collect information
          from children ourselves. A merchant may record a guest&apos;s age or
          name for an event booked by a parent or guardian, and a parent or
          guardian may sign a waiver for a child; that information is
          handled as described above, on the merchant&apos;s instructions.
        </p>

        <h2>Changes</h2>
        <p>
          If we change this policy, we will update the date at the top. For a
          significant change we will also tell merchants in the app or by
          email.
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
          <Mail />
        </p>
      </main>
      <SiteFooter />
    </>
  );
}
