import { PageHero } from "@/components/ui/Section";
import { Button } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <PageHero eyebrow="Page not found" title="This page has not taken the leap yet.">
      <Button href="/">Back to the homepage</Button>
    </PageHero>
  );
}
