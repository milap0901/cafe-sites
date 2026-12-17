import { Fragment } from "react";

// Splits text into per-character spans so CSS can spring each letter in. Wrap a phrase in *asterisks* to highlight it.
// Screen readers get one plain copy; the animated copy is hidden from them.
export default function Split({ text }: { text: string }) {
  const plain = text.replace(/\*/g, "");
  let i = 0;
  const parts = text.split(/(\*[^*]+\*)/).filter(Boolean);
  return (
    <>
      <span className="sr">{plain}</span>
      <span className="split" aria-hidden="true">
        {parts.map((part, pi) => {
          const em = part.startsWith("*");
          const words = (em ? part.slice(1, -1) : part).split(" ").filter(Boolean);
          const content = words.map((w, wi) => (
            <Fragment key={wi}>
              <span className="w">
                {Array.from(w).map((c, ci) => (
                  <span className="ch" key={ci} style={{ ["--i" as string]: i++ }}>
                    {c}
                  </span>
                ))}
              </span>{" "}
            </Fragment>
          ));
          return em ? <em key={pi}>{content}</em> : <Fragment key={pi}>{content}</Fragment>;
        })}
      </span>
    </>
  );
}
