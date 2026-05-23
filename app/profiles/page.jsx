import { PageHero } from "../../components/PageHero";

export default function ProfilesPage() {
  return (
    <main>
      <PageHero kicker="User Profiles / Portfolios" title="A professional identity layer for Minecraft work.">
        Profiles combine portfolio proof, past work, ratings, specialties, pricing, availability, social links, and verification badges.
      </PageHero>
      <section className="profile-grid">
        <article className="profile-card reveal visible"><div className="portfolio-strip build"></div><div className="profile-top"><span className="avatar emerald">B</span><span className="available">Available</span></div><h3>Builder portfolio</h3><p>Show build styles, galleries, scope preferences, pricing, and verified reviews.</p><div className="skill-tags"><span>Gallery</span><span>Specialties</span><span>Reviews</span></div></article>
        <article className="profile-card reveal visible"><div className="portfolio-strip code"></div><div className="profile-top"><span className="avatar diamond">D</span><span className="available busy">Limited</span></div><h3>Developer portfolio</h3><p>Show plugin categories, platform experience, configuration work, and maintenance options.</p><div className="skill-tags"><span>Plugins</span><span>Config</span><span>Escrow</span></div></article>
        <article className="profile-card reveal visible"><div className="portfolio-strip mod"></div><div className="profile-top"><span className="avatar purple">A</span><span className="available">Available</span></div><h3>Staff portfolio</h3><p>Show moderation, admin, event, support, appeals, and operations experience.</p><div className="skill-tags"><span>Admin</span><span>Moderation</span><span>Events</span></div></article>
        <article className="profile-card reveal visible"><div className="portfolio-strip creator"></div><div className="profile-top"><span className="avatar ruby">M</span><span className="available">Available</span></div><h3>Marketing portfolio</h3><p>Show TikTok campaigns, trailers, launch content, analytics, and media links.</p><div className="skill-tags"><span>TikTok</span><span>Trailers</span><span>Launches</span></div></article>
      </section>
    </main>
  );
}
