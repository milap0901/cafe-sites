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
  animated,
  includePlan,
}: {
  initial: string;
  choice: string;
  animated: string;
  includePlan: boolean;
}) {
  const { brand, plan } = useStudio();
  const custom = Boolean(brand.name.trim() || brand.palette !== 0 || brand.theme !== "m1");
  const notes = [
    animated && `I’d like an animated menu like the ${animated} demo, with my own dishes.`,
    !animated && custom && `Style: ${themes[brand.theme].label}, ${palettes[brand.palette].label}`,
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
      "Hi CafeSites, could I get a quote for my café?",
      "",
      `Café: ${field("cafe")}`,
      field("package") && `Package: ${field("package")}`,
      field("need") && `Looking for: ${field("need")}`,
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
      <label>
        Café name
        <input
          name="cafe"
          defaultValue={brand.name}
          required
          pattern=".*\S.*"
          maxLength={100}
          autoComplete="organization"
          placeholder="Your café or business name"
        />
      </label>
      <label>
        What do you need?
        <select name="need" defaultValue={choice}>
          <option value="">Help me choose</option>
          {needs.map((n) => (
            <option key={n}>{n}</option>
          ))}
        </select>
      </label>
      {initial && (
        <label>
          Website package
          <select name="package" defaultValue={initial}>
            <option value="">Help me choose</option>
            {packages.map((p) => (
              <option key={p.name}>{p.name}</option>
            ))}
          </select>
        </label>
      )}
      <label>
        Message (optional)
        <textarea
          name="message"
          defaultValue={notes}
          maxLength={600}
          rows={includePlan ? 5 : 2}
          placeholder="For example, I’d like a QR menu for my tables."
        />
      </label>
      <button type="submit" className="btn">
        Continue to WhatsApp <Arrow />
      </button>
      <p className="hint">Review your message in WhatsApp before sending.</p>
      {draft && (
        <p role="status">
          If WhatsApp didn’t open, <a href={whatsapp + draft}>open your draft</a> or{" "}
          <a href={`mailto:${CONTACT_EMAIL}?subject=CafeSites%20enquiry&body=${draft}`}>use email</a>.
        </p>
      )}
    </form>
  );
}
