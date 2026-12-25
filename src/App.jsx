import { useState } from "react";
import { CONFIG } from "./config.js";

export default function App() {
  const [form, setForm] = useState({ name: "", phone: "" });
  const [status, setStatus] = useState("idle"); // idle | saving | saved | error
  const [error, setError] = useState("");
  const [logoFailed, setLogoFailed] = useState(false);

  const update = (e) => {
    const { name } = e.target;
    let { value } = e.target;

    if (name === "name") {
      value = value.replace(/[^\p{L}\p{M} .]/gu, ""); // letters, spaces and dots only
    }
    if (name === "phone") {
      let digits = value.replace(/\D/g, "");
      // remove +91 from pasted or auto-filled numbers
      if (
        value.startsWith("+91") ||
        (digits.length === 12 && digits.startsWith("91"))
      ) {
        digits = digits.slice(2);
      }
      value = digits.slice(0, 10);
    }

    setForm({ ...form, [name]: value });
    setStatus("idle");
    setError("");
  };

  const fail = (message) => {
    setStatus("error");
    setError(message);
  };

  async function handleSubmit(e) {
    e.preventDefault();

    const name = form.name.trim().replace(/\s+/g, " ");
    const phone = form.phone;
    const letterCount = (name.match(/\p{L}/gu) || []).length;

    if (!name) return fail("Enter your name.");
    if (letterCount < 3) return fail("Name must have at least 3 letters.");
    if (!phone) return fail("Enter your phone number.");
    if (!/^[6-9]\d{9}$/.test(phone))
      return fail("Enter a valid 10-digit mobile number.");

    setStatus("saving");
    try {
      // URLSearchParams keeps this a "simple" request, so no CORS preflight is needed
      const res = await fetch(CONFIG.sheetUrl, {
        method: "POST",
        body: new URLSearchParams({ name, phone }),
      });
      const data = await res.json();
      if (!data.ok) throw new Error("Save failed");
      setForm({ name: "", phone: "" });
      setStatus("saved");
    } catch (err) {
      console.error(err);
      fail("Your details were not saved. Check your connection and try again.");
    }
  }

  const whatsappUrl = CONFIG.whatsappGroupUrl;

  return (
    <main className="page">
      <aside className="story">
        <div className="arch">
          <p className="story-title">Stand in your story</p>
          <p>Seven decades of footwear craftsmanship, handmade for today.</p>
        </div>
      </aside>

      <section className="panel">
        <header>
          {!CONFIG.logoUrl || logoFailed ? (
            <span className="wordmark">NUKH</span>
          ) : (
            <img
              className="logo"
              src={CONFIG.logoUrl}
              alt="NUKH"
              onError={() => setLogoFailed(true)}
            />
          )}
        </header>

        <h1>Lucky Draw Participation</h1>
        <p className="intro">
          <span>Get a chance to take home a piece of NUKH</span>
          <span>absolutely FREE! 🎁</span>
        </p>

        <form onSubmit={handleSubmit} noValidate>
          <label htmlFor="name">Name</label>
          <input
            id="name"
            name="name"
            autoComplete="name"
            maxLength={80}
            placeholder="Your full name"
            value={form.name}
            onChange={update}
          />

          <label htmlFor="phone">Phone number</label>
          <input
            id="phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            maxLength={20}
            placeholder="10-digit mobile number"
            value={form.phone}
            onChange={update}
          />

          <button className="btn primary" disabled={status === "saving"}>
            {status === "saving" ? "Sending…" : "Send details"}
          </button>

          <p className={`message ${status}`} role="status">
            {status === "saved" ? "Details sent. Thank you!" : error}
          </p>
        </form>

        <nav className="social" aria-label="Connect with us">
          <a
            className="btn"
            href={whatsappUrl}
            target="_blank"
            rel="noreferrer"
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M3 21l1.6-4.7A9 9 0 1 1 8 19.6z" />
              <path d="M8.5 8.5c0 4 3 7 7 7l1-1.8-2.5-1-1 1c-1.5-.6-2.6-1.7-3.2-3.2l1-1-1-2.5z" />
            </svg>
            WhatsApp
          </a>
          <a
            className="btn"
            href={CONFIG.instagramUrl}
            target="_blank"
            rel="noreferrer"
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <rect x="3" y="3" width="18" height="18" rx="5" />
              <circle cx="12" cy="12" r="4" />
              <circle cx="17" cy="7" r=".8" />
            </svg>
            Instagram
          </a>
        </nav>
      </section>
    </main>
  );
}
