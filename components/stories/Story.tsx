"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import { menus, courses, sundaes, type Menu } from "@/data/stories";
import { Arrow } from "../Shared";
import Cutlery from "./Cutlery";
import { Book } from "./Book";
import { Sundae, Sky } from "./Sundae";
import { useScrollTrack } from "./useScrollTrack";
import s from "./story.module.css";

const stages = ["Scoops", "Wafers", "Sprinkles", "Cherry"];

export default function Story({ menu }: { menu: Menu }) {
  const book = menu === "storybook";
  const { name, instruction } = menus[menu];
  const items = book ? courses : sundaes;
  const stops = book ? courses.map((d) => d.name) : stages;
  const { track, step, seek } = useScrollTrack(stops.length);
  const [flavour, setFlavour] = useState(0);
  const [opened, setOpened] = useState<number>();
  const selected = book ? step : flavour;
  const [bag, setBag] = useState(() => items.map(() => 0));
  const dialog = useRef<HTMLDialogElement>(null);
  const count = bag.reduce((sum, q) => sum + q, 0);
  const total = bag.reduce((sum, q, i) => sum + q * items[i].price, 0);
  function adjust(index: number, by: number) {
    setBag((old) => old.map((q, i) => (i === index ? Math.max(0, Math.min(99, q + by)) : q)));
  }
  function turn() {
    seek(step);
    setOpened(opened === step ? undefined : step);
  }
  const next = book ? "sundae" : "storybook";
  return (
    <div data-restaurant="" className={book ? s.table : s.parlour}>
      <div ref={track} className={s.track}>
        <section className={s.screen} aria-label={name + " demo"}>
          {book ? <Cutlery /> : <Sky />}
          <div className={s.bar}>
            <Link className={s.back} href="/demo">
              <Arrow angle={180} /> Demos
            </Link>
            <h1>{name}</h1>
            <button
              className={s.bag}
              aria-label={"Demo bag, " + count + " items"}
              onClick={() => dialog.current?.showModal()}
              aria-haspopup="dialog"
            >
              <svg
                width="19"
                height="21"
                viewBox="0 0 22 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                aria-hidden="true"
              >
                <path d="M3 7h16l1 15H2zM7 10V6a4 4 0 0 1 8 0v4" />
              </svg>
              <span aria-live="polite">
                {count}
                <span className={s.sr}> items in demo bag</span>
              </span>
            </button>
          </div>
          <div className={s.scene}>
            {book ? (
              <button
                className={s.spread}
                onClick={turn}
                aria-pressed={opened === step}
                aria-label={[
                  courses[step].name,
                  courses[step].note,
                  opened === step ? courses[step].undo : courses[step].hint,
                ].join(" · ")}
              >
                <Book open={opened} />
              </button>
            ) : (
              <div className={s.treat}>
                <Sundae flavour={flavour} />
              </div>
            )}
          </div>
          <div className={s.controls}>
            {!book && (
              <div className={s.flavours} role="group" aria-label="Sundae flavours">
                {sundaes.map((item, i) => (
                  <button key={item.name} onClick={() => setFlavour(i)} aria-pressed={flavour === i}>
                    <i style={{ backgroundColor: item.tint }} />
                    {item.name}
                  </button>
                ))}
              </div>
            )}
            <div className={s.caption} aria-live="polite">
              {book ? (
                <>
                  <b>{courses[step].name}</b>
                  <span className={s.sr}>{courses[step].note}</span>
                </>
              ) : (
                sundaes[flavour].note
              )}
            </div>
            <div className={s.actions}>
              <button
                className={s.round}
                aria-label={step === 0 ? "Last step" : "Previous step"}
                onClick={() => seek(step === 0 ? stops.length - 1 : step - 1)}
              >
                <Arrow angle={180} />
              </button>
              <button className={s.add} disabled={bag[selected] >= 99} onClick={() => adjust(selected, 1)}>
                {bag[selected] ? `Add another (${bag[selected]})` : "Add to bag"} · ₹{items[selected].price}
              </button>
              <button
                className={s.round}
                aria-label={step === stops.length - 1 ? "Start again" : "Next step"}
                onClick={() => seek((step + 1) % stops.length)}
              >
                <Arrow angle={0} />
              </button>
            </div>
            <div className={s.steps} role="group" aria-label={book ? "Menu pages" : "Build steps"}>
              {stops.map((label, i) => (
                <button
                  key={label}
                  aria-current={step === i ? "step" : undefined}
                  aria-label={label}
                  onClick={() => seek(i)}
                >
                  <i />
                </button>
              ))}
            </div>
            <div className={s.hint}>
              <span>
                {step === stops.length - 1 ? "Scroll up to replay" : instruction}{" "}
                <Arrow angle={step === stops.length - 1 ? -90 : 90} />
              </span>
              <span>Use the arrows to explore</span>
            </div>
          </div>
          <div className={s.foot}>
            <span>Demo only</span>
            <Link href={"/demo/" + next}>
              Try the {menus[next].label.toLowerCase()} <Arrow angle={0} />
            </Link>
            <Link href={"/contact?need=menu&from=" + menu}>
              Get this design <Arrow />
            </Link>
          </div>
        </section>
      </div>
      <dialog className={s.dialog} ref={dialog} aria-labelledby="bag-title">
        <div className={s.row}>
          <h2 id="bag-title">Your demo bag</h2>
          <button className={s.round} aria-label="Close bag" onClick={() => dialog.current?.close()}>
            ×
          </button>
        </div>
        {count === 0 ? (
          <p>Choose a favourite and tap “Add to bag”.</p>
        ) : (
          items.map(
            (item, i) =>
              bag[i] > 0 && (
                <div key={item.name} className={s.row}>
                  <strong>
                    {item.name} · ₹{item.price * bag[i]}
                  </strong>
                  <div className={s.quantity}>
                    <button aria-label={"Remove one " + item.name} onClick={() => adjust(i, -1)}>
                      −
                    </button>
                    {bag[i]}
                    <button
                      aria-label={"Add one " + item.name}
                      disabled={bag[i] >= 99}
                      onClick={() => adjust(i, 1)}
                    >
                      +
                    </button>
                  </div>
                </div>
              ),
          )
        )}
        <div className={s.row} aria-live="polite">
          Total <strong>₹{total}</strong>
        </div>
        <p>This is a sample menu. No payment or order will be sent.</p>
        <button className={s.add} onClick={() => dialog.current?.close()}>
          Back to menu
        </button>
      </dialog>
    </div>
  );
}
