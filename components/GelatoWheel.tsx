import { useEffect, useRef, useState } from "react";
import { type Recipe, flavours, sauces, extras, vessels } from "@/data/custom";
import FoodArt, { Piece } from "./FoodArt";

type Gelato = Extract<Recipe, { kind: "Gelato" }>;
const groups = ["Cup or cone", "Flavours", "Sauce", "Toppings"];
const choices = [vessels, flavours, sauces.slice(1), extras].flatMap((items, group) =>
  items.map((item, i) => ({ ...item, group, i })),
);
type Choice = (typeof choices)[number];

function Icon({ choice: { group, i } }: { choice: Choice }) {
  if (group === 0) return <Piece index={6 + i} />;
  if (group === 1) return <Piece index={i} />;
  if (group === 2) return <i className="syrup-dot" style={{ backgroundColor: sauces[i + 1].color }} />;
  if (i === 3) return <Piece index={8} />;
  if (i === 2)
    return (
      <span className="cream-top">
        <i />
        <i />
        <i />
      </span>
    );
  if (i === 1) return <i className="wafer-roll" />;
  return <i className="candy-dot" />;
}

export default function GelatoWheel({ recipe, change }: { recipe: Gelato; change: (r: Gelato) => void }) {
  const rail = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(vessels.length);
  useEffect(() => {
    // Begin at the first scoop. The standard cup is already included.
    const frame = requestAnimationFrame(() => {
      const el = rail.current!;
      el.scrollTop = vessels.length * el.querySelector("button")!.offsetHeight;
    });
    return () => cancelAnimationFrame(frame);
  }, []);
  const current = choices[index];
  const { vessel, scoops, sauce, extras: added } = recipe;
  const full = scoops.length === 3;
  function scrollToItem(n: number) {
    const el = rail.current!;
    const step = el.querySelector("button")!.offsetHeight;
    el.scrollTo({
      top: n * step,
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth",
    });
  }
  function amount({ group, i }: Choice) {
    switch (group) {
      case 0:
        return Number(i === vessel);
      case 1:
        return scoops.filter((f) => f === i).length;
      case 2:
        return Number(i + 1 === sauce);
      default:
        return Number(added.includes(i));
    }
  }
  function remove(n: number) {
    change({ ...recipe, scoops: scoops.filter((_, i) => n !== i) });
  }
  function choose(c: Choice) {
    const { group, i } = c;
    if (group === 0) change({ ...recipe, vessel: i });
    else if (group === 1) {
      if (!full) change({ ...recipe, scoops: [...scoops, i] });
      else if (amount(c)) remove(scoops.lastIndexOf(i));
    } else if (group === 2) change({ ...recipe, sauce: amount(c) ? 0 : i + 1 });
    else change({ ...recipe, extras: amount(c) ? added.filter((x) => x !== i) : [...added, i] });
  }
  const selected = !!amount(current);
  const minus = selected && (current.group > 1 || (current.group === 1 && full));
  const blocked = current.group === 1 && full && !selected;
  return (
    <>
      <div role="group" className="flavour-tabs" aria-label="Ice cream options">
        {groups.map((g, n) => (
          <button
            key={g}
            aria-pressed={current.group === n}
            onClick={() => scrollToItem(choices.findIndex((c) => c.group === n))}
          >
            {g}
          </button>
        ))}
      </div>
      <div className="dessert-scene">
        <div className="ice-display">
          <FoodArt recipe={recipe} />
        </div>
        <div
          className="flavour-wheel"
          aria-label="Swipe through ingredients"
          ref={rail}
          onScroll={(e) => {
            const el = e.currentTarget;
            const n = Math.round(el.scrollTop / el.querySelector("button")!.offsetHeight);
            setIndex(Math.max(0, Math.min(choices.length - 1, n)));
          }}
        >
          {choices.map((c, n) => (
            <button
              key={c.name}
              aria-label={c.name + " ₹" + c.price}
              aria-pressed={!!amount(c)}
              title={c.name}
              data-current={n === index}
              onClick={() => {
                scrollToItem(n);
                choose(c);
              }}
              onFocus={(e) => {
                if (e.target.matches(":focus-visible")) scrollToItem(n);
              }}
            >
              <span>
                <Icon choice={c} />
                {amount(c) > 0 && <b>{c.group === 1 ? amount(c) + "×" : "✓"}</b>}
              </span>
            </button>
          ))}
        </div>
      </div>
      <div className="gelato-controls">
        <div className="flavour-info">
          <div>
            <small>
              {groups[current.group]} · {scoops.length}/3 scoops
            </small>
            <strong key={current.name}>{current.name}</strong>
            <span>
              {current.price ? "₹" + current.price : "Included"}
              {minus
                ? " · Tap − to remove"
                : blocked
                  ? " · Remove a scoop first"
                  : current.group === 1 && selected
                    ? " · Tap + for another"
                    : ""}
            </span>
          </div>
          <button
            aria-label={(minus ? "Remove " : "Choose ") + current.name}
            disabled={blocked}
            onClick={() => {
              if (!current.group && selected) scrollToItem(vessels.length);
              else choose(current);
            }}
          >
            {minus ? "−" : !current.group && selected ? "→" : "+"}
          </button>
        </div>
        <div className="gelato-picks" aria-live="polite">
          {!scoops.length && <span>Tap a flavour or press + to add a scoop.</span>}
          {scoops.map((f, n) => (
            <button
              key={n}
              aria-label={"Remove " + flavours[f].name + " scoop " + (n + 1)}
              onClick={() => remove(n)}
            >
              {flavours[f].name} ×
            </button>
          ))}
        </div>
      </div>
    </>
  );
}
