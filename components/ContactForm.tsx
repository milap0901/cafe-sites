"use client";
import { CONTACT_EMAIL, WHATSAPP_NUMBER } from "@/data/site";

const NEEDS = ["New website", "Refresh my site", "Online menu", "Booking / ordering", "Google & local search"];

// No backend needed: submitting opens WhatsApp (app or web) with the enquiry typed out, ready for the visitor to press send.
export default function ContactForm() {
  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const d = new FormData(e.currentTarget);
    const needs = d.getAll("need").join(", ") || "not specified";
    const note = String(d.get("message") || "").trim();
    const text = [
      "Hi CafeSites, I'd like a website for my café.",
      "",
      `Name: ${d.get("name")}`,
      `Café: ${d.get("cafe")}`,
      `City: ${d.get("city") || "-"}`,
      `Current website: ${d.get("site") || "none"}`,
      `Looking for: ${needs}`,
      ...(note ? ["", note] : []),
    ].join("\n");
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`, "_blank", "noopener,noreferrer");
  }

  return (
    <form className="form rv" onSubmit={onSubmit}>
      <label>
        Your name
        <input type="text" name="name" required autoComplete="name" />
      </label>
      <label>
        Café name
        <input type="text" name="cafe" required />
      </label>
      <label>
        City
        <input type="text" name="city" autoComplete="address-level2" />
      </label>
      <label>
        Current website (if any)
        <input type="url" name="site" placeholder="https://" />
      </label>
      <fieldset style={{ border: 0, padding: 0 }}>
        <legend className="legend" style={{ marginBottom: 10 }}>
          What do you need?
        </legend>
        <div className="checks">
          {NEEDS.map(n => (
            <label key={n}>
              <input type="checkbox" name="need" value={n} />
              <span>{n}</span>
            </label>
          ))}
        </div>
      </fieldset>
      <label>
        Anything else?
        <textarea name="message" />
      </label>
      <div>
        <button className="btn" type="submit">
          Send on WhatsApp →
        </button>
        <p className="legend" style={{ marginTop: 14 }}>
          No WhatsApp? Email us at <a className="link" href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>.
        </p>
      </div>
    </form>
  );
}
