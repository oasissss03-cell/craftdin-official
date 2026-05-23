import { PageHero } from "../../components/PageHero";

export default function CommunitiesPage() {
  return (
    <main>
      <PageHero kicker="Communities & Teams" title="Organize the people behind a server.">
        Future team workspaces can group builders, developers, moderators, creators, and staff departments around launches and long-term operations.
      </PageHero>
      <section className="community-grid">
        <article className="community-card reveal visible"><h3>Launch teams</h3><p>Coordinate builders, developers, moderators, artists, writers, and marketers around a launch plan.</p></article>
        <article className="community-card reveal visible"><h3>Staff departments</h3><p>Separate moderation, appeals, support, development, and content responsibilities.</p></article>
        <article className="community-card reveal visible"><h3>Reputation trails</h3><p>Track contributions, reviews, badges, and verified collaboration history over time.</p></article>
      </section>
    </main>
  );
}
