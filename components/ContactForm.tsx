"use client";
import { useState } from "react";
import { needs, packages } from "@/data/content";
import { CONTACT_EMAIL, WHATSAPP_NUMBER } from "@/data/site";
import { useStudio } from "./StudioState";
import { palettes, themes, rupees } from "@/data/studio";
import { Arrow } from "./Shared";

export default function ContactForm({
  initial,
  choice,
  includePlan,
}: {
  initial: string;
  choice: string;
  includePlan: boolean;
}) {
  const { brand, plan } = useStudio();
  const custom = Boolean(brand.name.trim() || brand.palette !== 0 || brand.theme !== "m1");
  const notes = [
    custom && `Style: ${themes[brand.theme].label}, ${palettes[brand.palette].label}`,
    includePlan && plan.features.length > 0 && `Features: ${plan.features.join(", ")}`,
    includePlan && plan.budget && `First-year budget: ${rupees(Number(plan.budget))}`,
    includePlan && plan.monthly && `Estimated running costs: ${rupees(Number(plan.monthly))}/month`,
  ]
    .filter(Boolean)
    .join("\n");
  const [draft, setDraft] = useState("");
  const whatsapp = `https://wa.me/${WHATSAPP_NUMBER}?text=`;
  function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const d = new FormData(event.currentTarget);
    const field = (key: string) => String(d.get(key) || "").trim();
    const text = [
      "Hi CafeSites, I’d like to discuss a project.",
      "",
      `Name: ${field("name")}`,
      `Café: ${field("cafe")}`,
      field("city") && `City: ${field("city")}`,
      field("site") && `Website: ${field("site")}`,
      `Package: ${field("package") || "Please advise"}`,
      `Looking for: ${d.getAll("need").join(", ") || "Please advise"}`,
      field("message"),
    ]
      .filter(Boolean)
      .join("\n");
    const encoded = encodeURIComponent(text);
    setDraft(encoded);
    window.open(whatsapp + encoded, "_blank", "noopener,noreferrer");
  }
  return (
    <form onSubmit={submit} onChange={() => setDraft("")}>
      <div className="fields">
        <label>
          Your name *<input name="name" required pattern=".*\S.*" maxLength={80} autoComplete="name" />
        </label>
        <label>
          Café name *
          <input
            name="cafe"
            defaultValue={brand.name}
            required
            pattern=".*\S.*"
            maxLength={100}
            autoComplete="organization"
          />
        </label>
        <label>
          City
          <input name="city" maxLength={70} autoComplete="address-level2" />
        </label>
        <label>
          Current website
          <input type="url" name="site" maxLength={250} placeholder="https://" />
        </label>
      </div>
      <label>
        Website package
        <select name="package" defaultValue={initial}>
          <option value="">Help me choose</option>
          {packages.map((p) => (
            <option key={p.name}>{p.name}</option>
          ))}
        </select>
      </label>
      <fieldset>
        <legend>What do you need?</legend>
        <div className="checks">
          {needs.map((n) => (
            <label key={n}>
              <input type="checkbox" name="need" value={n} defaultChecked={n === choice} />
              <span>{n}</span>
            </label>
          ))}
        </div>
      </fieldset>
      <label>
        Anything else?
        <textarea
          name="message"
          defaultValue={notes}
          maxLength={600}
          rows={3}
          placeholder="Your goals, launch date or questions…"
        />
      </label>
      <p className="hint">
        Required fields are marked *. You can review the draft in WhatsApp before sending.
      </p>
      <button type="submit" className="btn">
        Continue to WhatsApp <Arrow />
      </button>
      {draft && (
        <p role="status">
          If WhatsApp didn’t open, <a href={whatsapp + draft}>open your draft</a> or{" "}
          <a href={`mailto:${CONTACT_EMAIL}?subject=CafeSites%20enquiry&body=${draft}`}>use email</a>.
        </p>
      )}
    </form>
  );
}
