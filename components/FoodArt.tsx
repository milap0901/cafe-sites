import { useId } from "react";
import { sauces, type Recipe } from "@/data/custom";
import { sampleName } from "@/data/studio";
import { useStudio } from "./StudioState";

// Each transparent sheet has three rows of three separately composited ingredients.
export function Piece({ index, pizza = false }: { index: number; pizza?: boolean }) {
  return (
    <i
      aria-hidden="true"
      className={"ingredient " + (pizza ? "savoury" : "sweet")}
      style={{ backgroundPosition: (index % 3) * 50 + "% " + Math.floor(index / 3) * 50 + "%" }}
    />
  );
}

function PizzaArt({ recipe, baked }: { recipe: Extract<Recipe, { kind: "Pizza" }>; baked: boolean }) {
  return (
    <div className={"pizza-art" + (baked ? " cooked" : "")} aria-hidden="true">
      <Piece index={0} pizza />
      <Piece index={1} pizza />
      {[6, 0, 5, 3, 2, 4, 1]
        .filter((n) => recipe.extras.includes(n))
        .map((n) => {
          const count = [6, 7, 12, 7, 11, 5, 10][n];
          const size = [17, 15, 7, 16, 7, 19, 18][n];
          return Array.from({ length: count }, (_, i) => {
            const angle = i * 2.4 + n * 1.35;
            const radius = 33 * Math.sqrt((i + 0.6) / count);
            return (
              <span
                key={n + ":" + i}
                style={{
                  left: 50 + Math.cos(angle) * radius + "%",
                  top: 50 + Math.sin(angle) * radius + "%",
                  width: size + "%",
                  rotate: angle * 61 + "deg",
                  animationDelay: i * 29 + "ms",
                }}
              >
                <Piece index={n + 2} pizza />
              </span>
            );
          });
        })}
    </div>
  );
}

function Drizzle({ sauce }: { sauce: number }) {
  const id = useId();
  return (
    <svg className="drip" viewBox="0 0 100 100" aria-hidden="true">
      <defs>
        <linearGradient id={id} x1="0%" y1="0%" x2="40%" y2="100%">
          <stop stopColor={sauces[sauce].color} />
          <stop offset=".55" stopColor={sauces[sauce].color} stopOpacity=".93" />
          <stop offset="1" stopColor={sauces[sauce].color} />
        </linearGradient>
      </defs>
      <path
        fill={"url(#" + id + ")"}
        d="M9 49 Q12 14 45 8 C63 3 89 21 92 47 Q93 59 87 56 C82 56 84 36 76 40 C70 41 79 71 68 70 C61 70 67 45 59 46 Q53 46 51 52 C43 59 47 36 38 37 C29 43 39 76 28 75 C20 76 28 44 20 42 Q16 41 15 49 Q12 55 9 49"
      />
      <path
        d="M24 26 Q34 15 47 14 M56 15 Q73 19 78 29 M28 45L28 62 M68 49 L68 57"
        fill="none"
        stroke="#ffffff77"
        strokeWidth="2.6"
        strokeLinecap="round"
      />
    </svg>
  );
}
function GelatoArt({ recipe }: { recipe: Extract<Recipe, { kind: "Gelato" }> }) {
  const { brand } = useStudio();
  const { scoops, sauce, vessel, extras } = recipe;
  const cone = vessel === 1;
  const top = scoops.length === 3 ? 10 : 28;
  const name = sampleName(brand);
  return (
    <div aria-hidden="true" className={"gelato-art " + (cone ? "cone" : "cupful")}>
      <div className="vessel">
        <Piece index={6 + vessel} />
      </div>
      {scoops.length > 0 && extras.includes(1) && (
        <span className="wafer-roll" style={{ top: top - 11 + "%" }} />
      )}
      {scoops.map((f, i) => {
        const high = i === 2;
        return (
          <div
            className="ball"
            key={i + ":" + f}
            style={{
              left: (high || scoops.length === 1 ? 50 : i === 0 ? 34 : 66) + "%",
              top: (high ? 10 : 28) + "%",
            }}
          >
            <Piece index={f} />
            {sauce > 0 && <Drizzle key={sauce} sauce={sauce} />}
            {extras.includes(0) &&
              Array.from({ length: 21 }, (_, j) => (
                <i
                  key={j}
                  className="sprinkle"
                  style={{
                    left: 50 + Math.sin(j * 2.4) * Math.sqrt(j) * 8 + "%",
                    top: 33 + Math.cos(j * 2.4) * Math.sqrt(j) * 5 + "%",
                    backgroundColor: ["#fff", "#f02c62", "#ffe249", "#37caad", "#8e46c6"][j % 5],
                    rotate: j * 73 + "deg",
                    animationDelay: j * 19 + "ms",
                  }}
                />
              ))}
          </div>
        );
      })}
      <div className="vessel front">
        <Piece index={6 + vessel} />
        {!cone && <b style={{ fontSize: Math.min(8, 74 / Math.max(name.length, 1)) + "cqw" }}>{name}</b>}
      </div>
      {scoops.length > 0 && extras.includes(2) && (
        <span className="cream-top" style={{ top: top - 9 + "%" }}>
          <i />
          <i />
          <i />
        </span>
      )}
      {scoops.length > 0 && extras.includes(3) && (
        <span className="maraschino" style={{ top: top - (extras.includes(2) ? 22 : 12) + "%" }}>
          <Piece index={8} />
        </span>
      )}
    </div>
  );
}
export default function FoodArt({ recipe, baked = true }: { recipe: Recipe; baked?: boolean }) {
  return recipe.kind === "Pizza" ? <PizzaArt recipe={recipe} baked={baked} /> : <GelatoArt recipe={recipe} />;
}
