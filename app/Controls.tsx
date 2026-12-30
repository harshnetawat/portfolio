"use client";
import { Moon, Sun } from "lucide-react";
import { useState, useEffect } from "react";
export function Theme() {
  const [dark, set] = useState(false);
  function change(value: boolean) {
    document.documentElement.classList.toggle("dark", value);
    set(value);
    localStorage.theme = value ? "dark" : "light";
  }
  useEffect(() => change(localStorage.theme === "dark"), []);
  return (
    <button aria-label="Switch color theme" onClick={() => change(!dark)}>
      {dark ? <Sun size={18} /> : <Moon size={18} />}
    </button>
  );
}
export function Contact() {
  const [text, set] = useState(""),
    [busy, wait] = useState(false),
    [failed, error] = useState(false);
  return (
    <form
      className="grid gap-4"
      onSubmit={async (e) => {
        e.preventDefault();
        const form = e.currentTarget;
        wait(true);
        set("");
        try {
          const r = await fetch("/api/contact", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(Object.fromEntries(new FormData(form))),
          });
          set((await r.json()).message);
          error(!r.ok);
          if (r.ok) form.reset();
        } catch {
          error(true);
          set("Could not connect. Please email me directly.");
        } finally {
          wait(false);
        }
      }}
    >
      <label>
        Name
        <input required maxLength={80} name="name" autoComplete="name" />
      </label>
      <label>
        Email
        <input
          required
          maxLength={254}
          name="email"
          type="email"
          autoComplete="email"
        />
      </label>
      <label>
        Message
        <textarea
          required
          minLength={10}
          maxLength={2000}
          rows={4}
          name="message"
        />
      </label>
      <button disabled={busy} className="btn">
        {busy ? "Saving…" : "Send message ↗"}
      </button>
      <p role={failed ? "alert" : "status"}>{text}</p>
    </form>
  );
}
