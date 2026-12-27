import { useRef, useState, type PointerEvent } from "react";
import { describe, sizes, toppings, type Recipe } from "@/data/custom";
import { useStudio } from "./StudioState";
import { sampleName } from "@/data/studio";
import FoodArt, { Piece } from "./FoodArt";

type Pizza = Extract<Recipe, { kind: "Pizza" }>;
export type Phase = "closed" | "open" | "baking" | "baked" | "saved";
export default function PizzaBox({
  recipe,
  change,
  phase,
  setPhase,
}: {
  recipe: Pizza;
  change: (r: Pizza) => void;
  phase: Phase;
  setPhase: (s: Phase) => void;
}) {
  const { brand } = useStudio();
  const name = sampleName(brand);
  const [drag, setDrag] = useState<{ x: number; y: number; i: number } | null>(null);
  const start = useRef<{ x: number; y: number; id: number } | null>(null);
  const moved = useRef(false);
  const box = useRef<HTMLButtonElement>(null);
  const locked = phase === "baking" || phase === "saved";
  const closed = phase === "closed" || phase === "saved";
  const baked = phase === "baked" || phase === "saved";
  function modify(i: number, drop = false) {
    const extra = recipe.extras.includes(i);
    if (drop && extra) return;
    change({ ...recipe, extras: extra ? recipe.extras.filter((e) => e !== i) : [...recipe.extras, i] });
  }
  function move(e: PointerEvent<HTMLButtonElement>, i: number) {
    const p = start.current;
    if (p?.id !== e.pointerId) return;
    if (Math.hypot(p.x - e.clientX, p.y - e.clientY) > 6) moved.current = true;
    if (moved.current) setDrag({ i, x: e.clientX, y: e.clientY });
  }
  function stop() {
    start.current = null;
    setDrag(null);
  }
  return (
    <div className="pizzeria" data-phase={phase}>
      <div className="topping-tray">
        <h3>Choose toppings</h3>
        <div>
          {[6, 0, 3, 1, 2, 5, 4].map((i) => (
            <button
              key={i}
              disabled={locked}
              aria-pressed={recipe.extras.includes(i)}
              onPointerDown={(e) => {
                if (!e.isPrimary || e.button !== 0) return;
                moved.current = false;
                start.current = { x: e.clientX, y: e.clientY, id: e.pointerId };
                e.currentTarget.setPointerCapture(e.pointerId);
              }}
              onPointerMove={(e) => move(e, i)}
              onPointerCancel={stop}
              onLostPointerCapture={stop}
              onPointerUp={(e) => {
                if (!start.current || e.pointerId !== start.current.id) return;
                const rect = box.current!.getBoundingClientRect();
                if (
                  moved.current &&
                  e.clientX >= rect.left &&
                  e.clientX <= rect.right &&
                  e.clientY >= rect.top &&
                  e.clientY <= rect.bottom
                )
                  modify(i, true);
                stop();
              }}
              onClick={(e) => {
                if (!moved.current || !e.detail) modify(i);
                moved.current = false;
              }}
            >
              <Piece index={i + 2} pizza />
              <b>{toppings[i].name}</b>
              <small>+₹{toppings[i].price}</small>
            </button>
          ))}
        </div>
      </div>
      <div className="pizza-worktop">
        <button
          className="pizza-box"
          ref={box}
          disabled={locked}
          onClick={() => setPhase(closed ? "open" : "closed")}
          aria-label={closed ? "Open pizza box" : "Close pizza box"}
        >
          <div className="pizza-base" style={{ scale: [0.76, 0.9, 1][recipe.size] }}>
            <FoodArt recipe={recipe} baked={baked} />
          </div>
          <div className="box-cover">
            <svg viewBox="0 0 120 120" fill="none" stroke="currentColor" strokeWidth="3" aria-hidden="true">
              <circle cx="60" cy="60" r="54" strokeDasharray="4 6" />
              <path d="M26 36Q59 10 94 36L60 101Z M28 45Q58 21 90 45 M18 65L26 62 M20 76L31 70 M98 76L89 70 M101 65L94 62" />
              <circle cx="53" cy="52" r="7" />
              <circle cx="72" cy="48" r="5" />
              <circle cx="62" cy="71" r="6" />
            </svg>
            <b style={{ fontSize: (name.length > 21 ? 7 : name.length > 14 ? 9 : 12) + "cqw" }}>{name}</b>
            <small>✦ PIZZERIA ✦</small>
            <span>{phase === "saved" ? "Boxed up!" : "Open the box ↗"}</span>
          </div>
        </button>
        {phase === "baking" && (
          <div className="oven-timer" role="status">
            Baking…
          </div>
        )}
      </div>
      <div className="pie-ticket">
        <h3>Your pizza</h3>
        <div className="sizes">
          {sizes.map((s, i) => (
            <button
              disabled={locked}
              key={i}
              aria-pressed={recipe.size === i}
              onClick={() => change({ ...recipe, size: i })}
            >
              {s.name}
            </button>
          ))}
        </div>
        <div className="pie-lines">
          <span>
            Tomato base <b>₹{sizes[recipe.size].price}</b>
          </span>
          {recipe.extras.map((t) => (
            <span key={t}>
              {toppings[t].name}
              <b>₹{toppings[t].price}</b>
            </span>
          ))}
          <strong>
            Total <b>₹{describe(recipe).price}</b>
          </strong>
        </div>
        <small>
          {phase === "baked"
            ? "Fresh from the oven"
            : phase === "baking"
              ? "Baking your pizza…"
              : phase === "saved"
                ? "Ready to serve"
                : closed
                  ? "Open the box to start."
                  : "Tap a topping to add or remove it."}
        </small>
        <i className="barcode" />
      </div>
      {drag && (
        <div className="drag-ingredient" style={{ top: drag.y, left: drag.x }}>
          <Piece index={drag.i + 2} pizza />
        </div>
      )}
    </div>
  );
}
