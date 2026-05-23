"use client";

import { useEffect, useMemo, useState } from "react";
import { supabase, isSupabaseConfigured } from "../lib/supabase";

const configs = {
  servers: {
    table: "server_listings",
    searchFields: ["name", "platform", "tags", "description", "hiring_status"],
    title: "Approved servers",
    empty: "No approved servers yet. Submit one and approve it in Supabase to see it here.",
    render: (item) => ({
      title: item.name,
      meta: [item.platform, item.hiring_status, item.player_count ? `${item.player_count} players` : null].filter(Boolean),
      body: item.description,
      tags: item.tags
    })
  },
  talent: {
    table: "talent_profiles",
    searchFields: ["display_name", "role", "specialties", "bio", "availability"],
    title: "Approved talent profiles",
    empty: "No approved talent profiles yet. Submitted profiles stay pending until approved.",
    render: (item) => ({
      title: item.display_name,
      meta: [item.role, item.availability, item.pricing].filter(Boolean),
      body: item.bio,
      tags: item.specialties
    })
  },
  hiring: {
    table: "hiring_posts",
    searchFields: ["title", "role_type", "budget", "requirements", "description"],
    title: "Approved hiring posts",
    empty: "No approved hiring posts yet. Submitted jobs stay pending until approved.",
    render: (item) => ({
      title: item.title,
      meta: [item.role_type, item.budget, item.timeline].filter(Boolean),
      body: item.description,
      tags: item.requirements
    })
  }
};

export function ListingBrowser({ type }) {
  const config = configs[type];
  const [items, setItems] = useState([]);
  const [query, setQuery] = useState("");
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");

  useEffect(() => {
    async function load() {
      if (!isSupabaseConfigured) {
        setMessage("Supabase is not connected yet. Add .env.local to load real listings.");
        setLoading(false);
        return;
      }

      const { data, error } = await supabase
        .from(config.table)
        .select("*")
        .eq("status", "approved")
        .order("created_at", { ascending: false });

      if (error) setMessage(error.message);
      setItems(data ?? []);
      setLoading(false);
    }

    load();
  }, [config.table]);

  const filtered = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    if (!normalized) return items;
    return items.filter((item) => config.searchFields.some((field) => String(item[field] ?? "").toLowerCase().includes(normalized)));
  }, [items, query, config.searchFields]);

  return (
    <section className="jobs-panel reveal visible">
      <div className="panel-header">
        <div>
          <p className="section-kicker">Public listings</p>
          <h2>{config.title}</h2>
        </div>
      </div>
      <div className="search-wrap"><span>Search</span><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search approved listings..." /></div>
      {loading && <p>Loading listings...</p>}
      {message && <p className="modal-note">{message}</p>}
      {!loading && !filtered.length && <p>{config.empty}</p>}
      <div className="database-list">
        {filtered.map((item) => {
          const view = config.render(item);
          return (
            <article className="database-card" key={item.id}>
              <h3>{view.title}</h3>
              <p>{view.body}</p>
              <div className="server-statline">{view.meta.map((meta) => <span key={meta}>{meta}</span>)}</div>
              {view.tags && <div className="skill-tags">{String(view.tags).split(",").slice(0, 8).map((tag) => <span key={tag.trim()}>{tag.trim()}</span>)}</div>}
            </article>
          );
        })}
      </div>
    </section>
  );
}
