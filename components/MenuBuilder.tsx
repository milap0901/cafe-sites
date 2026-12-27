"use client";
import { useEffect, useRef, useState } from "react";
import { describe, sizes, toppings, flavours, extras, sauces, type Recipe } from "@/data/custom";
import { useStudio } from "./StudioState";
import { sampleName } from "@/data/studio";
import FoodArt from "./FoodArt";
import "./builder.css";

export const pizza: Recipe = { kind: "Pizza", size: 1, extras: [0, 1] };
export const gelato: Recipe = { kind: "Gelato", scoops: [0, 1, 2], sauce: 2, extras: [0, 3] };
const pick = (length: number) => Math.floor(Math.random() * length);
function surprise(kind: Recipe["kind"]): Recipe {
  if (kind === "Pizza")
    return {
      kind,
      size: pick(sizes.length),
      extras: toppings.map((_, i) => i).filter(() => Math.random() > 0.4),
    };
  return {
    kind,
    scoops: Array.from({ length: 3 }, () => pick(flavours.length)),
    sauce: pick(sauces.length),
    extras: extras.map((_, i) => i).filter(() => Math.random() > 0.5),
  };
}

export function BuilderLinks({ open }: { open: (r: Recipe) => void }) {
  return (
    <div className="build-links">
      {[pizza, gelato].map((r) => (
        <button
          key={r.kind}
          onClick={() => open(r)}
          aria-label={`Build your own ${r.kind.toLowerCase()}`}
          aria-haspopup="dialog"
        >
          <img src={`/photos/${r.kind.toLowerCase()}.webp`} width={140} height={110} loading="lazy" alt="" />
          <span>
            Build your own<strong>{r.kind} ↗</strong>
          </span>
        </button>
      ))}
    </div>
  );
}

type Props = { initial: Recipe; editing: boolean; onSave: (r: Recipe) => void; onClose: () => void };
export default function MenuBuilder({ initial, editing, onSave, onClose }: Props) {
  const { brand } = useStudio();
  const ref = useRef<HTMLDialogElement>(null);
  const [recipe, setRecipe] = useState<Recipe>(initial);
  const [lid, setLid] = useState(false);
  const isPizza = recipe.kind === "Pizza";
  const item = describe(recipe);
  const active = isPizza || recipe.scoops.length > 0;
  useEffect(() => {
    const dialog = ref.current!;
    dialog.showModal();
    return () => dialog.close();
  }, []);
  function toggle(i: number) {
    setLid(false);
    const next = recipe.extras.includes(i) ? recipe.extras.filter((n) => n !== i) : [...recipe.extras, i];
    setRecipe({ ...recipe, extras: next.sort((a, b) => a - b) });
  }
  return (
    <dialog
      ref={ref}
      aria-labelledby="builder-title"
      className={`builder ${isPizza ? "pie" : "sundae"}`}
      onCancel={onClose}
      onClick={(e) => {
        if (e.target === ref.current) onClose();
      }}
    >
      <div className="build-grid">
        <div className="build-head">
          <h2 id="builder-title">{isPizza ? "Build your pizza" : "Build your gelato"}</h2>
          <button className="dismiss" aria-label="Close builder" onClick={onClose}>
            ×
          </button>
        </div>
        <div className="build-visual">
          {isPizza ? (
            <button
              className={`carton ${lid ? "closed" : ""}`}
              onClick={() => setLid(!lid)}
              aria-label={lid ? "Open pizza box" : "Close pizza box"}
            >
              <div className="size-preview" style={{ scale: [0.75, 0.9, 1][recipe.size] }}>
                <FoodArt recipe={recipe} compact={false} />
              </div>
              <div className="lid">
                <span>✦</span>
                <strong style={{ fontSize: brand.name.length > 14 ? "7cqw" : "11cqw" }}>
                  {sampleName(brand)}
                </strong>
                <small>P I Z Z E R I A</small>
              </div>
            </button>
          ) : (
            <FoodArt recipe={recipe} compact={false} />
          )}
          <span className="art-note">
            {isPizza
              ? lid
                ? "Tap to open"
                : "Tap the pizza to close the box"
              : active
                ? `${recipe.scoops.length} of 3 scoops`
                : "Choose your first scoop"}
          </span>
        </div>
        <div className="build-options">
          <div className="build-tools">
            <button
              onClick={() => {
                setRecipe(surprise(recipe.kind));
                setLid(false);
              }}
            >
              <span aria-hidden="true">✦ </span>Surprise me
            </button>
            <button
              onClick={() => {
                setRecipe(
                  isPizza
                    ? { kind: "Pizza", size: 1, extras: [] }
                    : { kind: "Gelato", scoops: [], sauce: 0, extras: [] },
                );
                setLid(false);
              }}
            >
              Clear
            </button>
          </div>
          {isPizza ? (
            <>
              <fieldset>
                <legend>Margherita size</legend>
                <div className="choices sizes">
                  {sizes.map((s, i) => (
                    <button
                      key={s.name}
                      aria-pressed={recipe.size === i}
                      onClick={() => {
                        setRecipe({ ...recipe, size: i });
                        setLid(false);
                      }}
                    >
                      {s.name} <small>₹{s.price}</small>
                    </button>
                  ))}
                </div>
              </fieldset>
              <fieldset>
                <legend>Choose toppings</legend>
                <div className="choices toppings">
                  {toppings.map((t, i) => (
                    <button key={t.name} aria-pressed={recipe.extras.includes(i)} onClick={() => toggle(i)}>
                      <i style={{ background: t.color }} />
                      {t.name}
                      <small>+₹{t.price}</small>
                    </button>
                  ))}
                </div>
              </fieldset>
            </>
          ) : (
            <>
              <fieldset>
                <legend>Pick up to 3 scoops</legend>
                <div className="choices flavours">
                  {flavours.map((f, i) => (
                    <button
                      key={f.name}
                      disabled={recipe.scoops.length === 3}
                      aria-label={`Add ${f.name} scoop for ₹${f.price}`}
                      onClick={() => setRecipe({ ...recipe, scoops: [...recipe.scoops, i] })}
                    >
                      <i style={{ background: f.color }} />
                      {f.name} <small>₹{f.price}</small>
                    </button>
                  ))}
                </div>
                <div className="scoop-list" aria-live="polite">
                  {recipe.scoops.length === 0 ? (
                    <small>Tap a flavour to start.</small>
                  ) : (
                    recipe.scoops.map((f, i) => (
                      <button
                        key={i}
                        aria-label={`Remove ${flavours[f].name} scoop ${i + 1}`}
                        onClick={() =>
                          setRecipe({ ...recipe, scoops: recipe.scoops.filter((_, n) => n !== i) })
                        }
                      >
                        {flavours[f].name} ×
                      </button>
                    ))
                  )}
                </div>
              </fieldset>
              <fieldset>
                <legend>Sauce</legend>
                <div className="choices sauces">
                  {sauces.map((s, i) => (
                    <button
                      key={s.name}
                      aria-pressed={recipe.sauce === i}
                      onClick={() => setRecipe({ ...recipe, sauce: i })}
                    >
                      {s.name}
                      {i > 0 && <small>+₹{s.price}</small>}
                    </button>
                  ))}
                </div>
              </fieldset>
              <fieldset>
                <legend>Finishing touches</legend>
                <div className="choices sauces">
                  {extras.map((e, i) => (
                    <button key={e.name} aria-pressed={recipe.extras.includes(i)} onClick={() => toggle(i)}>
                      {e.name}
                      <small>+₹{e.price}</small>
                    </button>
                  ))}
                </div>
              </fieldset>
            </>
          )}
        </div>
        <div className="build-foot">
          <div role="status">
            <small>Item total</small>
            <strong key={item.price}>₹{active ? item.price : 0}</strong>
          </div>
          <button className="btn" disabled={!active} onClick={() => onSave(recipe)}>
            {editing ? "Save changes" : "Add to order"} <span aria-hidden="true">→</span>
          </button>
        </div>
      </div>
    </dialog>
  );
}
