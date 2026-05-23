import { ListingBrowser } from "../../components/ListingBrowser";
import { PageHero } from "../../components/PageHero";
import { SubmitForm } from "../../components/SubmitForm";

export default function ServersPage() {
  return (
    <main>
      <PageHero kicker="Servers to Play" title="Find and submit Minecraft servers with real structure.">
        Server listings can include platform, tags, description, Discord link, player count, staff details, hiring status, screenshots, reviews, and reputation.
      </PageHero>
      <section className="app-grid">
        <ListingBrowser type="servers" />
        <SubmitForm type="server" />
      </section>
    </main>
  );
}
