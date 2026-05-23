import { PageHero } from "../../components/PageHero";

export default function AboutPage() {
  return (
    <main>
      <PageHero kicker="About Us" title="Built by people who understand Minecraft communities.">
        CraftdIn is shaped around the practical problems of server discovery, staff hiring, creator trust, and community operations.
      </PageHero>
      <section className="team-grid">
        <article className="team-card reveal visible"><div className="team-avatar">O</div><div><h3>Oasisss</h3><p>Co-founder focused on product direction, community trust, and making discovery feel professional for server owners.</p></div></article>
        <article className="team-card reveal visible"><div className="team-avatar diamond">B</div><div><h3>BPKOfficial</h3><p>Co-founder focused on platform strategy, creator workflows, and tools that help teams collaborate safely.</p></div></article>
      </section>
    </main>
  );
}
