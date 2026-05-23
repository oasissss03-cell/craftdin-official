import Link from "next/link";

export default function HomePage() {
  return (
    <main>
      <section className="hero section-grid">
        <div className="hero-copy reveal visible">
          <div className="eyebrow"><span></span> Centralized Minecraft discovery network</div>
          <h1>Build Your Minecraft Network.</h1>
          <p>The professional platform for Minecraft servers, creators, builders, and developers.</p>
          <div className="hero-actions">
            <Link className="primary-button" href="/servers">Browse Servers</Link>
            <Link className="secondary-button" href="/marketplace">Find Talent</Link>
          </div>
          <div className="trust-strip">
            <div><strong>Accounts</strong><span>Supabase auth ready</span></div>
            <div><strong>Submissions</strong><span>forms save to database</span></div>
            <div><strong>Approval</strong><span>pending before public</span></div>
          </div>
        </div>
        <div className="hero-visual reveal visible">
          <div className="portal-frame">
            <div className="portal-core"></div>
            <div className="floating-block block-a"></div>
            <div className="floating-block block-b"></div>
            <div className="floating-block block-c"></div>
            <div className="server-spire"><span></span><span></span><span></span><span></span></div>
            <div className="redstone-line"></div>
            <div className="visual-card talent-card"><span className="status-dot"></span><strong>Database-backed forms</strong><small>Servers, talent, and jobs can be submitted</small></div>
            <div className="visual-card contract-card"><strong>Approved listings</strong><small>Public pages show reviewed records</small></div>
          </div>
        </div>
      </section>

      <section className="about section-grid reveal visible">
        <div><p className="section-kicker">Real app direction</p><h2>CraftdIn now has the structure for accounts, submissions, and public listings.</h2></div>
        <p>This Next.js version connects to Supabase for authentication and database records. Server listings, talent profiles, and hiring posts submit as pending records, then appear publicly once approved.</p>
      </section>

      <section className="section-tabs reveal visible">
        <Link href="/servers">Servers to Play</Link>
        <Link href="/marketplace">Talent Marketplace</Link>
        <Link href="/hiring">Hiring / Recruitment</Link>
        <Link href="/communities">Communities & Teams</Link>
        <Link href="/profiles">User Profiles / Portfolios</Link>
      </section>

      <section className="final-cta reveal visible">
        <div className="portal-slice"></div>
        <h2>Next step: connect your Supabase keys.</h2>
        <p>Add `.env.local`, run the SQL in Supabase, and the app can start saving real submissions.</p>
        <Link className="primary-button" href="/dashboard">Open dashboard</Link>
      </section>
    </main>
  );
}
