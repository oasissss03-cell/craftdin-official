"use client";

import Link from "next/link";
import { useAuth } from "../../components/AuthProvider";

export default function DashboardPage() {
  const { user, loading } = useAuth();

  return (
    <main>
      <section className="page-hero reveal visible">
        <p className="section-kicker">Dashboard</p>
        <h1>Your CraftdIn control center.</h1>
        <p>Submit servers, talent profiles, and hiring posts. Records are saved as pending until approved in Supabase.</p>
      </section>
      <section className="detail-grid reveal visible">
        <article className="detail-card"><h3>Account</h3><p>{loading ? "Checking account..." : user ? `Logged in as ${user.email}` : "Log in or create an account to submit records."}</p></article>
        <article className="detail-card"><h3>Server listing</h3><p>Publish a server profile with tags, staff details, Discord link, player count, and hiring status.</p><Link className="secondary-button small" href="/servers">Submit server</Link></article>
        <article className="detail-card"><h3>Talent profile</h3><p>Create a professional profile for builders, developers, moderators, creators, and operators.</p><Link className="secondary-button small" href="/marketplace">Create profile</Link></article>
        <article className="detail-card"><h3>Hiring post</h3><p>Create structured recruitment posts with budget, role type, timeline, and requirements.</p><Link className="secondary-button small" href="/hiring">Post job</Link></article>
      </section>
    </main>
  );
}
