// Big statement whose words light up one by one as you scroll (driven by Motion.tsx). *Asterisks* = lime words.
export default function ScrubText({ text, className = "" }: { text: string; className?: string }) {
  const words = text.split(" ").map(w => ({ hl: w.startsWith("*") || w.endsWith("*"), w: w.replace(/\*/g, "") }));
  return (
    <p className={`statement scrub ${className}`}>
      {words.map((x, i) => (
        <span className={`sw${x.hl ? " hl" : ""}`} key={i}>
          {x.w}
        </span>
      ))}
    </p>
  );
}
