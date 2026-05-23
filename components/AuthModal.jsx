"use client";

import { useState } from "react";
import { supabase, isSupabaseConfigured } from "../lib/supabase";

export function AuthModal({ mode, onClose }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  if (!mode) return null;

  async function submit(event) {
    event.preventDefault();
    setMessage("");

    if (!isSupabaseConfigured) {
      setMessage("Add your Supabase URL and anon key to .env.local first.");
      return;
    }

    const result = mode === "register"
      ? await supabase.auth.signUp({ email, password })
      : await supabase.auth.signInWithPassword({ email, password });

    if (result.error) {
      setMessage(result.error.message);
      return;
    }

    setMessage(mode === "register" ? "Account created. Check your email if confirmation is enabled." : "Logged in.");
    if (mode === "login") setTimeout(onClose, 600);
  }

  return (
    <div className="modal-backdrop">
      <section className="auth-modal" role="dialog" aria-modal="true" aria-labelledby="modalTitle">
        <button className="close-modal" aria-label="Close modal" onClick={onClose}>x</button>
        <p className="section-kicker">{mode === "register" ? "Join the network" : "Welcome back"}</p>
        <h2 id="modalTitle">{mode === "register" ? "Create your CraftdIn account" : "Log in to CraftdIn"}</h2>
        <form onSubmit={submit}>
          <label>Email <input value={email} onChange={(event) => setEmail(event.target.value)} type="email" placeholder="you@server.com" required /></label>
          <label>Password <input value={password} onChange={(event) => setPassword(event.target.value)} type="password" placeholder="Password" required minLength={6} /></label>
          <button className="primary-button" type="submit">Continue</button>
        </form>
        {message && <p className="modal-note">{message}</p>}
      </section>
    </div>
  );
}
