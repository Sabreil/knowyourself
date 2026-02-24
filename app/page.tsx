"use client";

import { useState } from "react";

type WaitlistState = {
  loading: boolean;
  error: string | null;
  success: string | null;
};

export default function HomePage() {
  const [state, setState] = useState<WaitlistState>({ loading: false, error: null, success: null });

  async function onSubmit(formData: FormData) {
    setState({ loading: true, error: null, success: null });

    const payload = {
      name: String(formData.get("name") || "").trim(),
      email: String(formData.get("email") || "").trim()
    };

    try {
      const response = await fetch("/api/waitlist", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      });

      const data = (await response.json()) as { message?: string; error?: string };

      if (!response.ok) {
        setState({ loading: false, error: data.error ?? "Something went wrong.", success: null });
        return;
      }

      setState({ loading: false, error: null, success: data.message ?? "Added to waitlist." });
    } catch {
      setState({ loading: false, error: "Request failed. Try again.", success: null });
    }
  }

  return (
    <main>
      <section className="card">
        <h1 style={{ marginTop: 0, fontSize: "2rem" }}>Know Yourself. Let Your AI Know You Too.</h1>
        <p style={{ color: "#4b5563", maxWidth: 700 }}>
          A simple API that turns real assessment data into a structured personality profile your AI tools can use instantly.
        </p>
      </section>

      <section className="card" style={{ marginTop: "1rem" }}>
        <h2 style={{ marginTop: 0 }}>Join the Waitlist</h2>
        <form
          action={onSubmit}
          style={{ display: "grid", gap: "0.75rem", maxWidth: 420 }}
        >
          <label htmlFor="name">Name</label>
          <input id="name" name="name" required style={{ padding: "0.65rem", border: "1px solid #d1d5db", borderRadius: 8 }} />

          <label htmlFor="email">Email</label>
          <input id="email" type="email" name="email" required style={{ padding: "0.65rem", border: "1px solid #d1d5db", borderRadius: 8 }} />

          <button
            type="submit"
            disabled={state.loading}
            style={{
              marginTop: "0.5rem",
              background: "#111827",
              color: "white",
              border: "none",
              borderRadius: 8,
              padding: "0.75rem 1rem",
              cursor: "pointer"
            }}
          >
            {state.loading ? "Submitting..." : "Request Access"}
          </button>
        </form>

        {state.error && <p style={{ color: "#b91c1c", marginBottom: 0 }}>{state.error}</p>}
        {state.success && <p style={{ color: "#047857", marginBottom: 0 }}>{state.success}</p>}
      </section>
    </main>
  );
}
