"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { specials, type Special } from "@/data/cinder";
import { rupees } from "@/data/studio";
import { useStudio } from "@/components/StudioState";
import { Arrow } from "@/components/Shared";
import { createHeat } from "@/components/cinder/heat";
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
  const next = specials[index + 1];
  return (
    <section className={s.track} id={dish.id} aria-labelledby={dish.id + "-title"}>
      <div className={s.course}>
        <div className={s.scene}>
          <div className={s.food}>
            <Plating dish={dish} />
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
          <span className={s.hint}>
            <Arrow angle={90} />
            <span>Scroll to build</span>
            <span>Scroll back up</span>
          </span>
          <a href={next ? "#" + next.id : "#kitchen"}>
            {next ? "Next · " + next.category : "Our kitchen"}
            <Arrow angle={90} />
          </a>
        </div>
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
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    const courses = specials.map(({ id }) => {
      const track = document.getElementById(id)!;
      const panel = track.firstElementChild as HTMLElement;
      const draw = createHeat(panel.querySelector("canvas")!, id === "steak" ? 0.28 : 0.47);
      return { track, panel, draw, progress: -1 };
    });
    const kitchen = document.getElementById("kitchen")!;
    let width = window.innerWidth;
    let selected = -1;
    let anchor: { start: number; distance: number } | undefined;
    let remainder = 0;
    function syncSection() {
      if (!mast.current) return;
      const top = mast.current.getBoundingClientRect().bottom;
      const y = window.scrollY;
      const positions = courses.map(({ track, panel }) => {
        const rect = track.getBoundingClientRect();
        return {
          start: y + rect.top - top,
          distance: rect.height - panel.getBoundingClientRect().height,
          bottom: y + rect.bottom,
        };
      });

      // Each earlier dish also changes height when the mobile toolbar moves.
      // Compensate only for layout movement, retaining any simultaneous swipe.
      const current = positions[selected];
      const rotated = width !== window.innerWidth;
      if (
        current &&
        anchor &&
        (rotated || current.start !== anchor.start || current.distance !== anchor.distance)
      ) {
        const progress = courses[selected].progress;
        // Rotation or a shorter document can make the previous scroll offset invalid.
        // In that case, restore the dish directly from its last progress.
        const clamped = y + window.innerHeight >= document.documentElement.scrollHeight - 1;
        const shift = current.start - anchor.start + progress * (current.distance - anchor.distance);
        const target =
          rotated || clamped ? current.start + progress * current.distance : y + remainder + shift;
        window.scrollTo({ top: target, behavior: "instant" });
        // Keep subpixel precision over repeated small changes in toolbar height.
        const rounding = target - window.scrollY;
        remainder = Math.abs(rounding) < 1 ? rounding : 0;
      } else if (rotated && selected === courses.length) {
        kitchen.scrollIntoView({ block: "start", behavior: "instant" });
      }
      width = window.innerWidth;

      const scroll = window.scrollY + remainder;
      const mid = scroll + (top + window.innerHeight) / 2;
      const visible = positions.findIndex(({ bottom }) => bottom > mid);
      const next = visible === -1 ? courses.length : visible;
      if (selected !== next) {
        selected = next;
        setActive(courses[selected]?.track.id ?? "kitchen");
      }
      courses.forEach((course, i) => {
        const { start, distance } = positions[i];
        const progress =
          reduced.matches || distance <= 0 ? 1 : Math.max(0, Math.min(1, (scroll - start) / distance));
        if (course.progress === progress) return;
        course.progress = progress;
        course.track.style.setProperty("--assembly", String(progress));
        course.track.toggleAttribute("data-complete", progress >= 0.999);
        course.draw(progress);
      });
      anchor = positions[selected];
    }
    syncSection();
    const observer = new ResizeObserver(syncSection);
    for (const { track, panel } of courses) {
      observer.observe(track);
      observer.observe(panel);
    }
    window.addEventListener("scroll", syncSection, { passive: true });
    window.addEventListener("resize", syncSection);
    reduced.addEventListener("change", syncSection);
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", syncSection);
      window.removeEventListener("resize", syncSection);
      reduced.removeEventListener("change", syncSection);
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
