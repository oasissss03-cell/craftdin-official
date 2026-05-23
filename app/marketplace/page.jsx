import { ListingBrowser } from "../../components/ListingBrowser";
import { PageHero } from "../../components/PageHero";
import { SubmitForm } from "../../components/SubmitForm";

export default function MarketplacePage() {
  return (
    <main>
      <PageHero kicker="Talent Marketplace" title="A professional Minecraft talent directory.">
        Builders, plugin developers, moderators, configurators, lore writers, event hosts, and TikTok marketers can submit verified profiles.
      </PageHero>
      <section className="app-grid">
        <ListingBrowser type="talent" />
        <SubmitForm type="talent" />
      </section>
    </main>
  );
}
