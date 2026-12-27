"use client";
import { useEffect, useRef, useState } from "react";
import { describe, sizes, toppings, flavours, extras, sauces, type Recipe } from "@/data/custom";
import { sampleName } from "@/data/studio";
import { useStudio } from "./StudioState";
import GelatoWheel from "./GelatoWheel";
import PizzaBox, { type Phase } from "./PizzaBox";
import "./builder.css";

export const pizza: Recipe = { kind: "Pizza", size: 1, extras: [] };
export const gelato: Recipe = { kind: "Gelato", vessel: 0, scoops: [], sauce: 0, extras: [] };
const pick = (n: number) => Math.floor(Math.random() * n);
const randomExtras = (items: unknown[]) => items.map((_, i) => i).filter(() => Math.random() > 0.45);
function surprise(kind: Recipe["kind"]): Recipe {
  if (kind === "Pizza")
    return { kind, size: pick(sizes.length), extras: [6, ...randomExtras(toppings.slice(0, -1))] };
  return {
    kind,
    vessel: pick(2),
    scoops: Array.from({ length: 3 }, () => pick(flavours.length)),
    sauce: pick(sauces.length),
    extras: randomExtras(extras),
  };
}

export function BuilderLinks({ open, featured = false }: { open: (r: Recipe) => void; featured?: boolean }) {
  return (
    <div className={featured ? "menu-banners" : "build-links"}>
      {[pizza, gelato].map((r, i) => (
        <button
          key={r.kind}
          onClick={() => open(r)}
          aria-label={i ? "Make an ice cream" : "Make a pizza"}
          aria-haspopup="dialog"
        >
          <img
            src={"/photos/" + r.kind.toLowerCase() + ".webp"}
            width={508}
            height={508}
            loading="lazy"
            alt=""
          />
          <span>
            <strong>{i ? "Ice cream" : "Pizza"} ↗</strong>
            {featured && (i ? "Pick your flavours" : "Choose your toppings")}
          </span>
        </button>
      ))}
    </div>
  );
}

type Props = {
  initial: Recipe;
  editing: boolean;
  onSave: (r: Recipe) => void;
  onClose: () => void;
  onView: () => void;
};
export default function MenuBuilder({ initial, editing, onSave, onClose, onView }: Props) {
  const { brand } = useStudio();
  const modal = useRef<HTMLDialogElement>(null);
  const [recipe, setRecipe] = useState(initial);
  const [phase, setPhase] = useState<Phase>(editing ? "open" : "closed");
  const [session, setSession] = useState(0);
  const [copy, setCopy] = useState<"Copy link" | "Copied!" | "Show link">("Copy link");
  const [shareUrl, setShareUrl] = useState("");
  async function copyDemo() {
    const url = new URL("/demo", location.origin);
    url.searchParams.set("menu", recipe.kind.toLowerCase());
    url.hash = new URLSearchParams({
      preview: brand.name,
      style: brand.theme,
      colour: String(brand.palette),
    }).toString();
    try {
      await navigator.clipboard.writeText(url.href);
      setCopy("Copied!");
    } catch {
      setCopy("Show link");
      setShareUrl(url.href);
    }
  }
  useEffect(() => {
    if (copy !== "Copied!") return;
    const timer = setTimeout(() => setCopy("Copy link"), 1800);
    return () => clearTimeout(timer);
  }, [copy]);
  const pie = recipe.kind === "Pizza";
  const saved = phase === "saved";
  const baking = phase === "baking";
  const active = pie || recipe.scoops.length > 0;
  const item = describe(recipe);
  useEffect(() => {
    const node = modal.current!;
    node.showModal();
    return () => node.close();
  }, []);
  useEffect(() => {
    if (!baking) return;
    const timer = setTimeout(
      () => setPhase("baked"),
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ? 150 : 1650,
    );
    return () => clearTimeout(timer);
  }, [baking]);
  function change(next: Recipe) {
    setRecipe(next);
    setPhase("open");
  }
  function submit() {
    if (pie && phase === "closed") return setPhase("open");
    if (pie && phase === "open") return setPhase("baking");
    if (!active || saved || baking) return;
    onSave(recipe);
    setPhase("saved");
  }
  return (
    <dialog
      className={"builder " + (pie ? "pie" : "sundae")}
      ref={modal}
      aria-labelledby="builder-title"
      onCancel={onClose}
      onClick={(e) => {
        if (e.target === modal.current) onClose();
      }}
    >
      <div className="build-grid">
        <div className="builder-bar">
          <button aria-label="Close builder" onClick={onClose} className="back-menu">
            ←
          </button>
          <b>{sampleName(brand)}</b>
          <div className="menu-actions">
            <button onClick={copyDemo}>{copy}</button>
            {!saved && (
              <button
                disabled={baking}
                onClick={() => {
                  change(pie ? pizza : gelato);
                  setSession((n) => n + 1);
                }}
              >
                Reset
              </button>
            )}
          </div>
          {shareUrl && (
            <div className="share-url">
              <input
                aria-label="Demo link"
                value={shareUrl}
                readOnly
                autoFocus
                onFocus={(e) => e.currentTarget.select()}
                onClick={(e) => e.currentTarget.select()}
              />
              <button
                aria-label="Close link"
                onClick={() => {
                  setCopy("Copy link");
                  setShareUrl("");
                }}
              >
                ×
              </button>
            </div>
          )}
        </div>
        <div className="build-head">
          <h2 id="builder-title">
            {saved
              ? editing
                ? "Order updated"
                : "Added to order"
              : pie
                ? "Make your pizza"
                : "Make your ice cream"}
          </h2>
          {!saved && (
            <button disabled={baking} onClick={() => change(surprise(recipe.kind))}>
              ✦ Surprise me
            </button>
          )}
        </div>
        <div className="build-stage" inert={saved}>
          {recipe.kind === "Pizza" ? (
            <PizzaBox recipe={recipe} phase={phase} setPhase={setPhase} change={change} />
          ) : (
            <GelatoWheel key={session} recipe={recipe} change={change} />
          )}
        </div>
        <div className="build-foot">
          {saved ? (
            <div className="saved-order">
              <span role="status">
                ✓ {pie ? "Pizza" : "Ice cream"} · ₹{item.price} {editing ? "updated" : "added"}
              </span>
              {!editing && (
                <button
                  onClick={() => {
                    change(pie ? pizza : gelato);
                    setSession((n) => n + 1);
                  }}
                >
                  Make another
                </button>
              )}
              <button className="checkout" onClick={onView}>
                View order →
              </button>
            </div>
          ) : (
            <button className="checkout" disabled={!active || baking} onClick={submit}>
              <span>
                {pie && phase === "closed"
                  ? "Open the box"
                  : baking
                    ? "Baking…"
                    : pie && phase === "open"
                      ? "Bake pizza"
                      : editing
                        ? "Save changes"
                        : !active
                          ? "Choose a flavour first"
                          : "Add to order"}
              </span>
              <b aria-live="polite" key={item.price}>
                {active ? `₹${item.price} →` : ""}
              </b>
            </button>
          )}
          <small>Interactive demo · No real orders or payments</small>
        </div>
      </div>
    </dialog>
  );
}
