import { Legal } from "@/components/Legal";
import { pageMeta } from "@/lib/seo";
import { site } from "@/lib/site";

export const metadata = pageMeta(
  "Privacy Policy",
  "How Proxy BDC collects, uses and protects personal information from website visitors and enquiries.",
  "/privacy",
);

export default function PrivacyPage() {
  return (
    <Legal title="Privacy Policy" updated="December 2026">
      <p>
        This policy explains what information {site.name} collects through this website, how we use it and the choices
        you have.
      </p>

      <h2>Information we collect</h2>
      <ul>
        <li>Details you send us through the contact form: name, dealership, work email, phone, number of locations and message.</li>
        <li>Details you give when you book a call through our scheduler.</li>
        <li>With your consent, analytics data about how the site is used, such as pages visited and device type.</li>
      </ul>

      <h2>How we use it</h2>
      <ul>
        <li>To reply to your enquiry and arrange a call.</li>
        <li>To provide a quote and, if you become a client, deliver our services.</li>
        <li>To understand which pages are useful and to improve the website.</li>
      </ul>

      <h2>Cookies and analytics</h2>
      <p>
        Analytics cookies only load after you accept them in the cookie notice. You can decline, and the site works the
        same way.
      </p>

      <h2>Sharing</h2>
      <p>
        We do not sell your information. We use service providers to run the website, send email, store enquiries and
        host the scheduler. They may process your information on our behalf.
      </p>

      <h2>Keeping your information</h2>
      <p>
        We keep enquiries for as long as needed to respond to you and to keep reasonable business records, then delete
        them.
      </p>

      <h2>Your choices</h2>
      <p>
        You can ask to see, correct or delete the information we hold about you. Email{" "}
        <a href={"mailto:" + site.email}>{site.email}</a> and we will respond.
      </p>

      <h2>Changes</h2>
      <p>We will update this page when our practices change and show the date at the top.</p>
    </Legal>
  );
}
