"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { specials, type Special } from "@/data/cinder";
import { rupees } from "@/data/studio";
import { useStudio } from "@/components/StudioState";
import { Arrow } from "@/components/Shared";
import Plating from "@/components/cinder/Plating";
import s from "./restaurant.module.css";

const quote = "/contact?need=menu&from=cinder";
type Line = { dish: Special; option: string; quantity: number };
function lineName({ dish, option }: Line) {
  return dish.name + " " + dish.accent + (option ? " · " + option : "");
}

function Quantity({
  quantity,
  update,
  name,
  minimum = 1,
}: {
  quantity: number;
  update: (value: number) => void;
  name: string;
  minimum?: number;
}) {
  return (
    <div className={s.quantity}>
      <button
        disabled={quantity <= minimum}
        aria-label={"Decrease " + name}
        onClick={() => update(quantity - 1)}
      >
        −
      </button>
      <span>{quantity}</span>
      <button disabled={quantity >= 99} aria-label={"Increase " + name} onClick={() => update(quantity + 1)}>
        +
      </button>
    </div>
  );
}

function Course({ dish, index, add }: { dish: Special; index: number; add: (line: Line) => void }) {
  const [quantity, setQuantity] = useState(1);
  const [option, setOption] = useState<string>(dish.options[1] ?? "");
  const [replay, setReplay] = useState(0);
  const next = specials[index + 1];
  return (
    <section className={s.course} id={dish.id} aria-labelledby={dish.id + "-title"}>
      <div className={s.scene}>
        <div className={s.food}>
          <Plating key={replay} dish={dish} />
        </div>
        <div className={s.copy}>
          <div className={s.eyebrow}>
            0{index + 1} <i /> {dish.category}
          </div>
          <h2 id={dish.id + "-title"}>
            {dish.name} <em>{dish.accent}</em>
          </h2>
          <p>{dish.description}</p>
          {dish.options.length > 0 && (
            <fieldset className={s.options} aria-label="Steak doneness">
              {dish.options.map((value) => (
                <button key={value} aria-pressed={option === value} onClick={() => setOption(value)}>
                  {value}
                </button>
              ))}
            </fieldset>
          )}
          <div className={s.price}>{rupees(dish.price * quantity)}</div>
          <div className={s.controls}>
            <Quantity name={dish.category} quantity={quantity} update={setQuantity} />
            <button
              className={s.add}
              onClick={() => {
                add({ dish, option, quantity });
                setQuantity(1);
              }}
            >
              Add to order
              <span className={s.plus} aria-hidden="true">
                +
              </span>
              <strong className={s.inlinePrice}>{rupees(dish.price * quantity)}</strong>
            </button>
          </div>
        </div>
      </div>
      <div className={s.more}>
        <a href={next ? "#" + next.id : "#kitchen"}>
          {next ? "Next · " + next.category : "Our kitchen"}
          <Arrow angle={90} />
        </a>
        <button onClick={() => setReplay((i) => i + 1)} aria-label={"Replay " + dish.category + " animation"}>
          <svg
            width="17"
            height="17"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.7"
            aria-hidden="true"
          >
            <path d="M3 4v6h6M3 10a9 9 0 1 1 1 7" />
          </svg>
          Replay
        </button>
      </div>
    </section>
  );
}

export default function Restaurant() {
  const { brand } = useStudio();
  const [active, setActive] = useState<string>("burger");
  const [lines, setLines] = useState<Line[]>([]);
  const [confirmed, setConfirmed] = useState(false);
  const dialog = useRef<HTMLDialogElement>(null);
  const total = lines.reduce((sum, line) => sum + line.quantity * line.dish.price, 0);
  const count = lines.reduce((sum, line) => sum + line.quantity, 0);
  const mast = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const sections = [...specials.map(({ id }) => id), "kitchen"].map((id) => document.getElementById(id)!);
    let width = window.innerWidth;
    let selected: HTMLElement | undefined;
    function syncSection() {
      if (!mast.current) return;
      // A sideways phone can fit a different number of sections at the old scroll offset.
      // Keep the current dish when the width changes, but let browser toolbars resize freely.
      if (width !== window.innerWidth) {
        width = window.innerWidth;
        selected?.scrollIntoView({ block: "start", behavior: "instant" });
      }
      const mid = (mast.current.getBoundingClientRect().bottom + window.innerHeight) / 2;
      const next =
        sections.find((node) => node.getBoundingClientRect().bottom > mid) ?? sections[sections.length - 1];
      if (selected !== next) {
        selected = next;
        setActive(next.id);
      }
    }
    syncSection();
    window.addEventListener("scroll", syncSection, { passive: true });
    window.addEventListener("resize", syncSection);
    return () => {
      window.removeEventListener("scroll", syncSection);
      window.removeEventListener("resize", syncSection);
    };
  }, []);
  function add(line: Line) {
    setLines((old) => {
      const same = old.find((item) => item.dish === line.dish && item.option === line.option);
      if (!same) return [...old, line];
      return old.map((item) => (item === same ? { ...same, quantity: same.quantity + line.quantity } : item));
    });
    setConfirmed(false);
    dialog.current?.showModal();
  }
  function update(index: number, quantity: number) {
    setLines((old) =>
      old.map((line, i) => (i === index ? { ...line, quantity } : line)).filter((item) => item.quantity > 0),
    );
  }
  return (
    <div className={s.restaurant} data-restaurant="cinder">
      <div className={s.top}>
        <div className={s.strip}>
          <Link href="/#demo">
            <Arrow angle={180} /> CafeSites
          </Link>
          <span>Demo website</span>
          <Link href={quote}>
            Get this design <Arrow />
          </Link>
        </div>
        <div ref={mast} className={s.mast}>
          <h1 className={s.brand}>
            <svg width="24" height="32" viewBox="0 0 28 36" fill="currentColor" aria-hidden="true">
              <path d="M13 0C16 10 4 14 8 21c-4-2-4-7-4-7-8 13 2 21 8 21-6-6 1-10 2-16 6 6 7 10 3 16C34 30 27 9 13 0Z" />
            </svg>
            <span>{brand.name.trim() || "Cinder"}</span>
          </h1>
          <div className={s.tabs} role="navigation" aria-label="Restaurant menu">
            {specials.map((dish) => (
              <a
                key={dish.id}
                href={"#" + dish.id}
                aria-current={active === dish.id ? "location" : undefined}
              >
                {dish.category}
              </a>
            ))}
          </div>
          <div className={s.right}>
            <a href="#kitchen">Visit us</a>
            <button
              className={s.bag}
              aria-label={"View order, " + count + " items"}
              onClick={() => dialog.current?.showModal()}
            >
              <svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                aria-hidden="true"
              >
                <path d="M4 8h16l1 13H3L4 8Zm4 1V6a4 4 0 1 1 8 0v3" />
              </svg>
              <span>{count}</span>
            </button>
          </div>
        </div>
      </div>
      {specials.map((dish, index) => (
        <Course key={dish.id} {...{ dish, index, add }} />
      ))}
      <section id="kitchen" className={s.kitchen}>
        <div>
          <div className={s.eyebrow}>Our kitchen</div>
          <h2>
            From the <em>fire.</em>
          </h2>
          <p>
            We stretch the dough by hand, sear our burgers to order and finish each steak with a spoonful of
            herb butter.
          </p>
        </div>
        <div>
          <h3>Visit us</h3>
          <p>
            Riverfront, Ahmedabad
            <br />
            Every day, noon to 11 pm
          </p>
          <small>Sample restaurant and opening hours</small>
          <a href="#burger">
            Back to menu <Arrow angle={-90} />
          </a>
        </div>
      </section>
      <dialog
        onClose={() => setConfirmed(false)}
        ref={dialog}
        className={s.drawer}
        aria-labelledby="bag-title"
      >
        <button className={s.close} aria-label="Close order" onClick={() => dialog.current?.close()}>
          ×
        </button>
        <h2 id="bag-title">{confirmed ? "Demo complete" : "Your order"}</h2>
        {confirmed ? (
          <>
            <p>You tried the full order flow. No order or payment was sent.</p>
            <Link className={s.add} href={quote}>
              Get this design <Arrow />
            </Link>
          </>
        ) : lines.length ? (
          <>
            <p>Demo only. No payment or real order.</p>
            {lines.map((line, index) => (
              <div key={line.dish.id + line.option} className={s.line}>
                <strong>{lineName(line)}</strong>
                <span>{rupees(line.dish.price * line.quantity)}</span>
                <Quantity
                  minimum={0}
                  quantity={line.quantity}
                  name={lineName(line)}
                  update={(value) => update(index, value)}
                />
                <button onClick={() => update(index, 0)}>Remove</button>
              </div>
            ))}
            <div className={s.total}>
              Total <span>{rupees(total)}</span>
            </div>
            <button
              className={s.add}
              onClick={() => {
                setLines([]);
                setConfirmed(true);
              }}
            >
              Place demo order <Arrow angle={0} />
            </button>
          </>
        ) : (
          <p>Your bag is empty. Add a dish to try a sample order.</p>
        )}
        <button className={s.continue} onClick={() => dialog.current?.close()}>
          Back to menu
        </button>
      </dialog>
    </div>
  );
}
