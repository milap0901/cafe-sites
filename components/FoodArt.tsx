import { sampleName } from "@/data/studio";
import { useStudio } from "./StudioState";
import { useId } from "react";
import { flavours, sauces, type Recipe } from "@/data/custom";

function Ingredient({ index }: { index: number }) {
  switch (index) {
    case 0:
      return (
        <g>
          <circle r="16" fill="#b32915" />
          <circle r="14" fill="#ee4b2a" />
          {[0, 120, 240].map((a) => (
            <path key={a} transform={`rotate(${a})`} fill="#ffb451" d="M-8-8Q0-15 8-8L2-2H-2Z" />
          ))}
        </g>
      );
    case 1:
      return (
        <g>
          <path d="M-1 22Q-31-3 2-26Q29 3-1 22" fill="#388336" />
          <path d="M-1 22Q-4-7 2-26Q26 1-1 22" fill="#69a839" />
          <path d="M-1 25V-16M-1 9l9-10M-1 2l-8-10" fill="none" stroke="#ced979" strokeWidth="1.4" />
        </g>
      );
    case 2:
      return (
        <g fill="none">
          <circle r="9" stroke="#291c1b" strokeWidth="7" />
          <path d="M-7-5q6-7 13-2" stroke="#796052" strokeWidth="2" />
        </g>
      );
    case 3:
      return (
        <g stroke="#ac683a" strokeWidth="2">
          <path fill="#ffe7c3" d="M-15 1C-25-19 21-23 16 1L5 3 7 13H-7L-5 3Z" />
          <path d="M-12 0Q0-10 13 0" fill="#9f6134" />
        </g>
      );
    case 4:
      return (
        <g>
          <rect x="-7" y="-6" rx="4" width="14" height="12" fill="#ffbc05" stroke="#dc8406" />
          <path d="M-4-3h7" stroke="#fff196" strokeWidth="3" />
        </g>
      );
    default:
      return <path d="M-15-11Q-24 21 18 9Q-12 24-15-11" fill="#fff5fb" stroke="#ba679a" strokeWidth="3" />;
  }
}

// Deterministic points around concentric rings keep the menu and ticket artwork identical.
function pieces(index: number) {
  const count = [8, 7, 13, 8, 24, 9][index];
  return Array.from({ length: count }, (_, i) => {
    const angle = 2.4 * i + index * 1.03;
    const r = 113 * Math.sqrt((i + 0.7) / count);
    return (
      <g
        key={i}
        transform={`translate(${160 + r * Math.cos(angle)} ${160 + r * Math.sin(angle)}) rotate(${angle * 38})`}
      >
        <g className="fall" style={{ animationDelay: i * 13 + "ms" }}>
          <Ingredient index={index} />
        </g>
      </g>
    );
  });
}

function PizzaArt({ recipe, compact }: { recipe: Extract<Recipe, { kind: "Pizza" }>; compact: boolean }) {
  const id = useId();
  return (
    <svg viewBox="0 0 320 320" aria-hidden="true" className="pizza-art">
      <defs>
        <radialGradient id={id}>
          <stop stopColor="#e48a32" offset=".79" />
          <stop stopColor="#ffcc74" offset=".89" />
          <stop stopColor="#de7629" offset=".97" />
          <stop stopColor="#954318" offset="1" />
        </radialGradient>
        <radialGradient id={id + "cheese"}>
          <stop stopColor="#fff7bb" />
          <stop offset="1" stopColor="#ffc753" />
        </radialGradient>
      </defs>
      <circle cx="160" cy="163" r="151" fill="#80441c" />
      <circle cx="160" cy="159" r="151" fill={`url(#${id})`} />
      {Array.from({ length: compact ? 12 : 85 }, (_, i) => (
        <ellipse
          key={i}
          cx="160"
          cy={15 + (i % 11)}
          rx={1 + ((i * 7) % 6)}
          ry={1 + (i % 3)}
          transform={`rotate(${i * 137.5} 160 160)`}
          fill={i % 2 ? "#792804" : "#fff9ba"}
          opacity={0.25 + (i % 5) * 0.1}
        />
      ))}
      <circle cx="160" cy="160" r="132" fill="#c73a12" />
      <circle cx="160" cy="160" r="126" fill={`url(#${id}cheese)`} />
      {Array.from({ length: compact ? 12 : 96 }, (_, i) => (
        <ellipse
          key={i}
          cx="160"
          cy={35 + ((i * 29) % 121)}
          rx={4 + (i % 9)}
          ry={3 + (i % 7)}
          transform={`rotate(${i * 137.5} 160 160)`}
          fill={["#fffbd1", "#fff5bb", "#eb7114", "#e24310", "#ffce63"][i % 5]}
          opacity={i % 5 === 3 ? 0.38 : 0.7}
        />
      ))}
      {[0, 45, 90, 135].map((i) => (
        <path
          key={i}
          transform={`rotate(${i} 160 160)`}
          d="M14 160h292"
          stroke="#993612"
          opacity=".24"
          strokeWidth="2"
        />
      ))}
      {recipe.extras.map((i) => (
        <g key={i}>{pieces(i)}</g>
      ))}
    </svg>
  );
}

function GelatoArt({ recipe, compact }: { recipe: Extract<Recipe, { kind: "Gelato" }>; compact: boolean }) {
  const { brand } = useStudio();
  const name = sampleName(brand);
  const id = useId();
  const count = recipe.scoops.length;
  const positions =
    count === 1
      ? [[160, 141]]
      : count === 2
        ? [
            [110, 146],
            [210, 146],
          ]
        : [
            [110, 149],
            [210, 149],
            [160, 88],
          ];
  const top = count === 3 ? 88 : count === 2 ? 146 : 141;
  const cherryOffset = recipe.extras.includes(2) ? -22 : 0;
  return (
    <svg className="gelato-art" viewBox="0 -45 320 370" aria-hidden="true">
      <defs>
        <radialGradient id={id + "shade"} cx=".31" cy=".22" r=".8">
          <stop stopColor="#fff" stopOpacity=".58" />
          <stop offset=".63" stopColor="#fff4de" stopOpacity=".04" />
          <stop offset="1" stopColor="#64282a" stopOpacity=".34" />
        </radialGradient>
        <linearGradient id={id + "cup"}>
          <stop stopColor="#cfafa4" />
          <stop offset=".18" stopColor="#fff8e8" />
          <stop offset=".55" stopColor="#fff3e8" />
          <stop offset=".89" stopColor="#e4c8c0" />
          <stop offset="1" stopColor="#bf9892" />
        </linearGradient>
      </defs>
      <ellipse cx="160" cy="293" rx="94" ry="13" fill="#612b58" opacity=".18" />
      <ellipse cx="160" cy="178" rx="113" ry="35" fill="#aa736c" stroke="#fff7ef" strokeWidth="7" />
      {recipe.extras.includes(1) && (
        <g transform="rotate(22 217 150)">
          <g className="fall">
            <rect
              x="205"
              y="3"
              width="28"
              height="173"
              rx="7"
              fill="#eaac57"
              stroke="#bf7436"
              strokeWidth="3"
            />
            {Array.from({ length: 8 }, (_, i) => (
              <path d={`M206 ${11 + i * 19}l25 13`} key={i} stroke="#803c25" strokeWidth="9" />
            ))}
          </g>
        </g>
      )}
      {recipe.scoops.map((f, i) => {
        const [x, y] = positions[i];
        return (
          <g key={i + "-" + f} transform={`translate(${x} ${y})`}>
            <g className="fall" style={{ animationDelay: i * 55 + "ms" }}>
              <circle r="65" fill={flavours[f].color} />
              {Array.from({ length: 20 }, (_, j) => (
                <circle
                  key={j}
                  cx={-55 + j * 5.8}
                  cy={Math.sqrt(60 ** 2 - (-55 + j * 5.8) ** 2) - 3}
                  r={6 + (j % 6)}
                  fill={flavours[f].color}
                />
              ))}
              <circle r="65" fill={`url(#${id}shade)`} />
              {Array.from({ length: compact ? 0 : 115 }, (_, j) => (
                <ellipse
                  key={j}
                  transform={`rotate(${j * 137.51})`}
                  cx="0"
                  cy={Math.sqrt(j / 115) * 60}
                  rx={1 + (j % 4)}
                  ry={0.9 + (j % 2)}
                  fill={j % 3 ? "white" : "#471814"}
                  opacity={j % 4 === 0 ? 0.19 : 0.105}
                />
              ))}
              {recipe.sauce > 0 && (
                <path
                  key={recipe.sauce}
                  className="drizzle"
                  d="M-56-18Q-41-53-26-51L-45 7Q-42 26-34 1L-7-59Q7-63 1-43L-13 17Q-14 34-6 17L23-52Q35-48 33-38L25 6Q23 25 34 12L51-21"
                  stroke={sauces[recipe.sauce].color}
                  strokeWidth="9"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  fill="none"
                />
              )}
              {recipe.extras.includes(0) &&
                Array.from({ length: 22 }, (_, j) => (
                  <rect
                    key={j}
                    className="sprinkle"
                    transform={`rotate(${j * 137})`}
                    x="-5"
                    y={6 + j * 2.25}
                    rx="2.5"
                    width="11"
                    height="5"
                    fill={["#e23e57", "#ffef9d", "#5eacc7", "#fff", "#9fce5f"][j % 5]}
                  />
                ))}
            </g>
          </g>
        );
      })}
      {count > 0 && (
        <g transform={`translate(${count === 2 ? 142 : 160} ${top - 55})`}>
          {recipe.extras.includes(2) && (
            <g className="fall">
              <path
                d="M-39 2Q-47-10-29-15Q-39-25-20-30Q2-35-2-53Q33-40 23-27Q43-20 29-10Q50 2 31 10Q-12 22-39 2"
                fill="#fffbed"
                stroke="#e8cfbe"
                strokeWidth="2"
              />
              <path d="M-31-13Q-9-4 25-21M-22-29Q0-22 13-35" fill="none" stroke="#eedacd" strokeWidth="4" />
            </g>
          )}
          {recipe.extras.includes(3) && (
            <g transform={`translate(10 ${cherryOffset})`}>
              <g className="fall">
                <path
                  d="M3-15Q9-40 26-48"
                  fill="none"
                  stroke="#4b5622"
                  strokeWidth="4"
                  strokeLinecap="round"
                />
                <circle cy="-6" r="18" fill="#b9092f" />
                <circle cy="-10" cx="-3" r="14" fill="#ec183c" />
                <ellipse cx="-8" cy="-15" rx="5" ry="3" fill="#ffb2a5" />
              </g>
            </g>
          )}
        </g>
      )}
      <path d="M47 177Q57 218 160 213T273 177L249 271Q238 294 160 294T71 271Z" fill={`url(#${id}cup)`} />
      <path
        d="M47 177C47 222 273 223 273 177"
        stroke="#fffcf5"
        strokeWidth="9"
        fill="none"
        strokeLinecap="round"
      />
      <text
        x="160"
        y="252"
        textAnchor="middle"
        fill="#b32651"
        fontFamily="DM Sans Variable, sans-serif"
        fontWeight="950"
        fontSize="26"
        letterSpacing="-1"
        textLength={name.length > 10 ? 162 : undefined}
        lengthAdjust="spacingAndGlyphs"
      >
        {name}
      </text>
      <text
        x="160"
        y="270"
        textAnchor="middle"
        fill="#b32651"
        fontWeight="bold"
        fontSize="10"
        letterSpacing="3"
      >
        GELATO
      </text>
    </svg>
  );
}
export default function FoodArt({ recipe, compact = true }: { recipe: Recipe; compact?: boolean }) {
  return recipe.kind === "Pizza" ? (
    <PizzaArt recipe={recipe} compact={compact} />
  ) : (
    <GelatoArt recipe={recipe} compact={compact} />
  );
}
