import { Legal } from "@/components/Legal";
import { pageMeta } from "@/lib/seo";
import { site } from "@/lib/site";

export const metadata = pageMeta(
  "Terms of Service",
  "The terms for using the Proxy BDC website.",
  "/terms",
);

export default function TermsPage() {
  return (
    <Legal title="Terms of Service" updated="December 2026">
      <p>
        These terms cover your use of this website. Services we provide to clients are covered by a separate written
        agreement.
      </p>

      <h2>Using the site</h2>
      <p>
        You may use this website for lawful purposes only. Please do not attempt to disrupt it, copy it in bulk or
        submit false information through our forms.
      </p>

      <h2>Information on the site</h2>
      <p>
        We aim to keep the content accurate, but it is general information and not a quote or an offer. Prices and
        terms are confirmed in writing before any service begins.
      </p>

      <h2>Intellectual property</h2>
      <p>
        The text, design and branding on this site belong to {site.name}. You may not reuse them without our written
        permission.
      </p>

      <h2>Third party links and tools</h2>
      <p>
        The site may link to or embed third party tools, such as a scheduler. We are not responsible for their content
        or practices.
      </p>

      <h2>Liability</h2>
      <p>
        The website is provided as is. To the extent the law allows, {site.name} is not liable for losses arising from
        use of the site.
      </p>

      <h2>Contact</h2>
      <p>
        Questions about these terms can be sent to <a href={"mailto:" + site.email}>{site.email}</a>.
      </p>
    </Legal>
  );
}
