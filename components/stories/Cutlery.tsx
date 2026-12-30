import s from "./story.module.css";

export default function Cutlery() {
  return (
    <svg className={s.cutlery} viewBox="0 0 1200 500" fill="url(#silver)" aria-hidden="true">
      <defs>
        <linearGradient id="silver">
          {["#897e72", "#fff4e3", "#b7a697", "#fff7eb", "#c1afa0", "#857467", "#ffebd4"].map((color, i) => (
            <stop key={i} offset={i / 6} stopColor={color} />
          ))}
        </linearGradient>
      </defs>
      <g className={s.fork}>
        <path d="M70 56Q66 57 66 73L63 168Q63 188 84 204C100 217 71 405 76 430Q94 453 111 430C115 409 88 216 104 204Q125 189 125 168L122 73Q122 55 118 56L114 164Q110 176 107 164L105 58Q103 54 101 58L98 164Q94 177 90 164L87 58Q85 54 83 58L81 164Q77 176 74 164Z" />
        <path d="M88 275L80 420Q86 437 101 430" fill="none" stroke="#fffce5" strokeWidth="3" />
      </g>
      <g className={s.knife}>
        <path d="M1112 55Q1075 81 1079 232Q1092 243 1101 244L1095 426Q1112 450 1128 426L1120 65Q1120 54 1112 55" />
        <path d="M1084 230Q1081 88 1114 60M1099 418L1106 252" stroke="#fffde5" strokeWidth="3" fill="none" />
      </g>
    </svg>
  );
}
