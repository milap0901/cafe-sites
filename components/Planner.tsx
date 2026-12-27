"use client";
import Link from "next/link";
import { useEffect, useRef } from "react";
import { capabilities, estimate, initialPlan, rupees } from "@/data/studio";
import { useStudio } from "./StudioState";
import { Arrow, Star } from "./Shared";
export default function Planner() {
  const panel = useRef<HTMLElement>(null);
  useEffect(() => {
    function reveal() {
      if (location.hash !== "#plan") return;
      const details = panel.current?.closest("details");
      if (details) {
        details.open = true;
        details.scrollIntoView({ block: "start" });
      }
    }
    reveal();
    window.addEventListener("hashchange", reveal);
    return () => window.removeEventListener("hashchange", reveal);
  }, []);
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
    <section className="planner" id="plan" ref={panel}>
      <div>
        <p className="tag">
          <Star />
          Package finder
        </p>
        <h2>
          What will <em>you need?</em>
        </h2>
        <p>Choose any extras. We’ll suggest a package.</p>
        <div className="features">
          {capabilities.map((f) => (
            <button key={f.name} aria-pressed={plan.features.includes(f.name)} onClick={() => toggle(f.name)}>
              {f.name} <span aria-hidden="true">{plan.features.includes(f.name) ? "✓" : "+"}</span>
            </button>
          ))}
        </div>
        <details className="costs">
          <summary>Check my budget (optional)</summary>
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
                    onChange={(e) =>
                      setPlan({ ...plan, [key]: e.target.value.replace(/\D/g, "").slice(0, 8) })
                    }
                  />
                </span>
              </label>
            ))}
          </div>
          <p className="hint">
            Enter your own estimates for hosting, ongoing support and subscriptions. We’ll confirm actual
            costs in a written quote.
          </p>
        </details>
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
          Review my request <Arrow />
        </Link>
        <button className="reset" onClick={() => setPlan(initialPlan)}>
          Clear choices
        </button>
      </div>
    </section>
  );
}
