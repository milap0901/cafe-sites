"use client";
import Link from "next/link";
import { capabilities, estimate, initialPlan, rupees } from "@/data/studio";
import { useStudio } from "./StudioState";
import { Arrow, Star } from "./Shared";
export default function Planner() {
  const { plan, setPlan, brand } = useStudio();
  const { tier, sections, launchBudget } = estimate(plan);
  function toggle(feature: string) {
    const chosen = plan.features.includes(feature);
    let next = chosen ? plan.features.filter((f) => f !== feature) : [...plan.features, feature];
    if (feature === "Kitchen & billing" && !chosen && !next.includes("QR ordering")) next.push("QR ordering");
    if (feature === "QR ordering" && chosen) next = next.filter((f) => f !== "Kitchen & billing");
    setPlan({ ...plan, features: next });
  }
  return (
    <section className="planner" id="plan">
      <div>
        <p className="tag">
          <Star />
          Project planner
        </p>
        <h2>
          What will <em>you need?</em>
        </h2>
        <p>Every site covers your menu, hours and directions. Pick the extras you want to include.</p>
        <div className="features">
          {capabilities.map((f) => (
            <button key={f.name} aria-pressed={plan.features.includes(f.name)} onClick={() => toggle(f.name)}>
              {f.name} <span aria-hidden="true">{plan.features.includes(f.name) ? "✓" : "+"}</span>
            </button>
          ))}
        </div>
        <div className="budget-fields">
          {(["budget", "monthly"] as const).map((key, i) => (
            <label key={key}>
              {i ? "Monthly running costs" : "First-year budget"}
              <span>
                ₹
                <input
                  aria-label={i ? "Monthly running costs in rupees" : "First-year budget in rupees"}
                  inputMode="numeric"
                  placeholder="Optional"
                  value={plan[key]}
                  onChange={(e) => setPlan({ ...plan, [key]: e.target.value.replace(/\D/g, "").slice(0, 8) })}
                />
              </span>
            </label>
          ))}
        </div>
        <p className="hint">
          Enter your own estimates for hosting, ongoing support and subscriptions. We’ll confirm actual costs
          in a written quote.
        </p>
      </div>
      <div className="plan-result">
        <div aria-live="polite">
          <p className="tag">Suggested package</p>
          <h3 key={tier}>{tier}</h3>
          <p>
            {brand.name.trim() || "Your café"} ·{" "}
            {sections.length === 1 ? "One page" : sections.length + " sections"}
          </p>
          <p>{sections.join(" · ")}</p>
          {plan.budget && (
            <div className="estimate">
              <small>{launchBudget >= 0 ? "Available for setup" : "Over budget by"}</small>
              <strong>{rupees(Math.abs(launchBudget))}</strong>
              <small>
                {rupees(Number(plan.budget))} less {rupees(Number(plan.monthly))} × 12 months
              </small>
            </div>
          )}
        </div>
        <Link href={`/contact?package=${encodeURIComponent(tier)}&from=planner`} className="btn">
          Review my brief <Arrow />
        </Link>
        <button className="reset" onClick={() => setPlan(initialPlan)}>
          Clear choices
        </button>
      </div>
    </section>
  );
}
