import { ListingBrowser } from "../../components/ListingBrowser";
import { PageHero } from "../../components/PageHero";
import { SubmitForm } from "../../components/SubmitForm";

export default function HiringPage() {
  return (
    <main>
      <PageHero kicker="Hiring / Recruitment" title="Post structured jobs instead of scattered Discord messages.">
        Server owners can submit hiring posts with role type, budget, timeline, requirements, contact links, and project details.
      </PageHero>
      <section className="app-grid">
        <ListingBrowser type="hiring" />
        <SubmitForm type="hiring" />
      </section>
    </main>
  );
}
