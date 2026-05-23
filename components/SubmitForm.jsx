"use client";

import { useState } from "react";
import { supabase, isSupabaseConfigured } from "../lib/supabase";
import { useAuth } from "./AuthProvider";

const formConfig = {
  server: {
    table: "server_listings",
    title: "Submit a server",
    submit: "Submit server for review",
    fields: [
      ["name", "Server name", "text"],
      ["platform", "Java, Bedrock, or Crossplay", "text"],
      ["tags", "Tags / playstyles", "text"],
      ["description", "Server description", "textarea"],
      ["discord_url", "Discord link", "url"],
      ["player_count", "Current player count", "number"],
      ["hiring_status", "Hiring status", "text"],
      ["staff_list", "Owner / staff list", "textarea"],
      ["media_links", "Banner, logo, or screenshot links", "textarea"]
    ]
  },
  talent: {
    table: "talent_profiles",
    title: "Create a talent profile",
    submit: "Submit profile for review",
    fields: [
      ["display_name", "Display name", "text"],
      ["role", "Primary role", "text"],
      ["specialties", "Specialties", "text"],
      ["bio", "Profile bio", "textarea"],
      ["portfolio_links", "Portfolio / gallery links", "textarea"],
      ["past_work", "Past servers worked on", "textarea"],
      ["pricing", "Pricing (optional)", "text"],
      ["availability", "Availability status", "text"],
      ["social_links", "Social / media links", "textarea"]
    ]
  },
  hiring: {
    table: "hiring_posts",
    title: "Post a hiring listing",
    submit: "Submit job for review",
    fields: [
      ["title", "Job title", "text"],
      ["role_type", "Role type", "text"],
      ["budget", "Budget / compensation", "text"],
      ["timeline", "Timeline", "text"],
      ["requirements", "Requirements", "textarea"],
      ["description", "Job description", "textarea"],
      ["discord_url", "Contact / Discord link", "url"]
    ]
  }
};

export function SubmitForm({ type }) {
  const config = formConfig[type];
  const { user } = useAuth();
  const [values, setValues] = useState({});
  const [status, setStatus] = useState("");
  const [saving, setSaving] = useState(false);

  function update(name, value) {
    setValues((current) => ({ ...current, [name]: value }));
  }

  async function submit(event) {
    event.preventDefault();
    setStatus("");

    if (!isSupabaseConfigured) {
      setStatus("Add Supabase keys to .env.local before submitting.");
      return;
    }

    if (!user) {
      setStatus("Create an account or log in before submitting.");
      return;
    }

    setSaving(true);
    const { error } = await supabase.from(config.table).insert({
      ...values,
      user_id: user.id,
      status: "pending"
    });
    setSaving(false);

    if (error) {
      setStatus(error.message);
      return;
    }

    setValues({});
    setStatus("Submitted for review. It will appear publicly after approval.");
  }

  return (
    <section className="form-panel reveal visible">
      <p className="section-kicker">Database form</p>
      <h2>{config.title}</h2>
      <form className="app-form" onSubmit={submit}>
        {config.fields.map(([name, label, inputType]) => (
          <label key={name}>
            {label}
            {inputType === "textarea" ? (
              <textarea value={values[name] ?? ""} onChange={(event) => update(name, event.target.value)} required={name !== "pricing"} />
            ) : (
              <input value={values[name] ?? ""} onChange={(event) => update(name, event.target.value)} type={inputType} required={name !== "pricing"} />
            )}
          </label>
        ))}
        <button className="primary-button" type="submit" disabled={saving}>{saving ? "Submitting..." : config.submit}</button>
      </form>
      {status && <p className="modal-note">{status}</p>}
    </section>
  );
}
