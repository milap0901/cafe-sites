import { type CSSProperties } from "react";
import { courses } from "@/data/stories";
import { specials } from "@/data/cinder";
import Plating from "../cinder/Plating";
import { Sundae } from "./Sundae";
import s from "./book.module.css";

function Pizza() {
  return (
    <span className={s.pizza}>
      <span className={s.pie} />
      {[0, 1, 2].map((i) => (
        <i key={i} />
      ))}
      <span className={s.slice} />
    </span>
  );
}

function Page({ index, back = false, open = false }: { index: number; back?: boolean; open?: boolean }) {
  const dish = courses[index];
  return (
    <span className={back ? s.back : s.front} data-open={open}>
      <span className={s.print}>
        <span className={s.kicker}>✳ &nbsp; {dish.section} &nbsp; ✳</span>
        <strong>{dish.name}</strong>
        <span className={s.note}>{dish.note}</span>
        <span className={s.price}>₹{dish.price}</span>
      </span>
      {!back && (
        <>
          <span className={s.number}>Nº 0{index + 1}</span>
          <span className={s.plate}>
            {index === 0 ? <Pizza /> : index === 1 ? <Plating dish={specials[0]} heat={false} /> : <Sundae />}
          </span>
          <span className={s.hand}>{open ? dish.undo : dish.hint} ↗</span>
        </>
      )}
    </span>
  );
}

// The back of each turning leaf carries the description for the next dish.
export function Book({ open, preview = false }: { open?: number; preview?: boolean }) {
  return (
    <span className={s.book} data-preview={preview} aria-hidden="true">
      <Page back index={0} />
      {(preview ? courses.slice(0, 1) : courses).map((dish, index) => (
        <span key={dish.name} className={s.leaf} style={{ "--index": index } as CSSProperties}>
          <Page index={index} open={open === index} />
          {!preview && index + 1 < courses.length && <Page back index={index + 1} />}
        </span>
      ))}
    </span>
  );
}
