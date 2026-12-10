import { ButtonLink } from "@/components/Button";
import { PageHero } from "@/components/PageHero";

export default function NotFound() {
  return (
    <PageHero title="This page does not exist" intro="The link may be old, or the address may have a typo.">
      <ButtonLink href="/">Back to the homepage</ButtonLink>
    </PageHero>
  );
}
