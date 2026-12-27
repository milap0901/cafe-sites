import type { products } from "@/data/demo";

export default function Dish({ art }: { art: (typeof products)[number]["art"] }) {
  return (
    <svg
      className={"dish dish-" + art}
      viewBox="0 0 80 80"
      aria-hidden="true"
      stroke="#452814"
      strokeLinejoin="round"
      strokeWidth="2.2"
    >
      <ellipse cx="41" cy="65" rx="24" ry="4" fill="#452814" opacity=".13" stroke="none" />
      {art === "cup" ? (
        <g>
          <ellipse cx="37" cy="55" rx="31" ry="10" fill="#ffedbb" />
          <path d="M55 25Q80 19 69 40Q64 48 51 45L54 39Q66 40 65 31L54 32Z" fill="#ff7638" />
          <path d="M14 25q1 33 22 33t23-33" fill="#ff7638" />
          <ellipse cx="36.5" cy="25" rx="22.5" ry="9" fill="#fff5db" />
          <ellipse cx="36.5" cy="27" rx="18" ry="6" fill="#9a5326" stroke="none" />
          <path fill="#fff4ce" stroke="none" d="M37 31Q16 22 31 23l6 2q22-7 0 6" />
        </g>
      ) : art === "latte" ? (
        <g transform="rotate(7 40 40)">
          <path d="M44 29 50 9h12" strokeWidth="5" stroke="#337456" fill="none" />
          <path d="M20 19h40l-6 47H26Z" fill="#fff2cd" />
          <path d="M21 29q9-6 19 1t19-2l-5 38H26Z" fill="#bb6d37" />
          <path fill="#f5b665" d="m26 28 11 2-2 10-10-2zm17 7 10-3 3 9-11 3z" />
          <path stroke="white" strokeWidth="3" d="m29 45 2 14" />
        </g>
      ) : art === "toast" ? (
        <g transform="rotate(-14 40 40)">
          <path d="M17 31Q6 9 39 10t23 22v30H17Z" fill="#da8043" />
          <path d="M22 30Q12 16 39 15t18 15v26H22Z" fill="#ffdd96" />
          <path d="M26 28q10-17 26 0v21H26Z" fill="#fff1d5" stroke="none" />
          {[
            [32, 28],
            [47, 32],
            [35, 44],
          ].map(([x, y]) => (
            <circle key={x} cx={x} cy={y} r="7" fill="#ee4738" />
          ))}
          <path d="m27 19 6 5 5-6m3 6 6 4 4-6" stroke="#54824b" strokeWidth="4" fill="none" />
        </g>
      ) : (
        <g>
          <circle cx="40" cy="40" r="27" fill="#b7582b" />
          <circle cx="40" cy="36" r="26" fill="#f2ae56" />
          {[
            [26, 26],
            [54, 25],
            [38, 35],
            [51, 46],
            [28, 48],
            [40, 18],
          ].map(([x, y]) => (
            <rect
              key={x}
              x={x - 3}
              y={y - 3}
              width="7"
              height="7"
              rx="2"
              fill="#643826"
              transform={`rotate(24 ${x} ${y})`}
            />
          ))}
        </g>
      )}
    </svg>
  );
}
