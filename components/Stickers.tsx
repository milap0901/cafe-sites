// Hero stickers: flat SVG shapes that bob on their own and drift with the mouse (data-depth, see Motion.tsx).
function star(points: number, outer: number, inner: number) {
  return Array.from({ length: points * 2 }, (_, k) => {
    const r = k % 2 ? inner : outer;
    const a = (Math.PI * k) / points - Math.PI / 2;
    return `${(50 + r * Math.cos(a)).toFixed(1)},${(50 + r * Math.sin(a)).toFixed(1)}`;
  }).join(" ");
}

export default function Stickers() {
  return (
    <div className="stickers" aria-hidden="true">
      <div className="sticker s1" data-depth="1.2">
        <svg viewBox="0 0 100 100">
          <polygon points={star(12, 48, 36)} fill="#d4ff3a" />
          <text x="50" y="57" textAnchor="middle" fontSize="20" fontWeight="800" fill="#0f0b09" fontFamily="system-ui">NEW!</text>
        </svg>
      </div>
      <div className="sticker s2" data-depth="-0.8">
        <svg viewBox="0 0 100 100">
          <circle cx="50" cy="50" r="46" fill="#ff5a36" />
          <circle cx="34" cy="40" r="6" fill="#0f0b09" />
          <circle cx="66" cy="40" r="6" fill="#0f0b09" />
          <path d="M28 60q22 22 44 0" fill="none" stroke="#0f0b09" strokeWidth="7" strokeLinecap="round" />
        </svg>
      </div>
      <div className="sticker s3" data-depth="1.6">
        <svg viewBox="0 0 100 100">
          <rect x="6" y="6" width="88" height="88" rx="26" fill="#b79cff" />
          <path d="M26 38h38v14a16 16 0 0 1-16 16h-6a16 16 0 0 1-16-16z" fill="#0f0b09" />
          <path d="M64 42h4a8 8 0 0 1 0 16h-5" fill="none" stroke="#0f0b09" strokeWidth="5" strokeLinecap="round" />
          <path d="M35 30c-3-4 3-6 0-11M47 30c-3-4 3-6 0-11" fill="none" stroke="#0f0b09" strokeWidth="4" strokeLinecap="round" />
        </svg>
      </div>
      <div className="sticker s4" data-depth="-1.4">
        <svg viewBox="0 0 100 100">
          <path d="M8 50q10-24 21 0t21 0 21 0 21 0" fill="none" stroke="#f6efe3" strokeWidth="9" strokeLinecap="round" />
        </svg>
      </div>
    </div>
  );
}
