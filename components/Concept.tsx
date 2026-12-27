"use client";
import { useRef, useState } from "react";
import Link from "next/link";
import { projects } from "@/data/projects";
import { sampleName, themeStyle, themes, rupees, type Identity, type Theme } from "@/data/studio";
import { Arrow } from "./Shared";
import { useStudio } from "./StudioState";

function useSelection() {
  const [size, setSize] = useState(0);
  const [option, setOption] = useState(0);
  const [confirmed, setConfirmed] = useState(false);
  return { size, setSize, option, setOption, confirmed, setConfirmed };
}
function Checkout({ theme, selection }: { theme: Theme; selection: ReturnType<typeof useSelection> }) {
  const { size, setSize, option, setOption, confirmed, setConfirmed } = selection;
  const { subject, sizeLabel, sizes, prices, optionLabel, options, day, action } = themes[theme].checkout;
  const cost = prices.length ? rupees(prices[size]) : "";
  const date = day ? day + " · " : "";
  return (
    <div className="sample-controls">
      <strong>{confirmed ? "Demo complete" : subject}</strong>
      {confirmed ? (
        <div role="status">
          <p>
            {subject} · {sizes[size]} · {date}
            {options[option]} {cost}
          </p>
          <p>No order or reservation was sent.</p>
          <button className="concept-action" onClick={() => setConfirmed(false)}>
            Change selection
          </button>
        </div>
      ) : (
        <>
          <fieldset>
            <legend>{sizeLabel}</legend>
            {sizes.map((v, i) => (
              <button key={v} aria-pressed={size === i} onClick={() => setSize(i)}>
                {v}
              </button>
            ))}
          </fieldset>
          <fieldset>
            <legend>{optionLabel}</legend>
            {options.map((v, i) => (
              <button key={v} aria-pressed={option === i} onClick={() => setOption(i)}>
                {v}
              </button>
            ))}
          </fieldset>
          <button className="concept-action" onClick={() => setConfirmed(true)}>
            {action} {cost} <Arrow angle={0} />
          </button>
        </>
      )}
    </div>
  );
}

export default function Concept({ brand, project = false }: { brand: Identity; project?: boolean }) {
  const selection = useSelection();
  const dialog = useRef<HTMLDialogElement>(null);
  const { setBrand } = useStudio();
  const [page, setPage] = useState(0);
  const [open, setOpen] = useState(false);
  const [phone, setPhone] = useState(false);
  const theme = themes[brand.theme],
    p =
      (project && projects.find((entry) => entry.name === brand.name && entry.variant === brand.theme)) ||
      projects.find((entry) => entry.variant === brand.theme) ||
      projects[0];
  const name = sampleName(brand);

  const shot = page === 2 && brand.theme === "m1" ? "beans" : theme.shot;
  function display() {
    return (
      <div className={`sample-browser design-${brand.theme}`} style={themeStyle(brand)}>
        <div className="sample-bar">
          <button onClick={() => setPage(0)} className="sample-name">
            {name}
          </button>
          <div>
            {["Home", "Menu", brand.theme === "m1" ? "Shop" : brand.theme === "m2" ? "Book" : "Cakes"].map(
              (s, i) => (
                <button aria-pressed={page === i} key={s} onClick={() => setPage(i)}>
                  {s}
                </button>
              ),
            )}
          </div>
        </div>
        <div className={"sample-grid sub-" + page} key={brand.theme + page}>
          <div className="sample-copy">
            {page === 0 ? (
              <>
                <small>{p.kind}</small>
                <strong>
                  {p.lead}
                  <i>{p.em}</i>
                </strong>
                <p>{p.foot}</p>
                <button className="concept-action" onClick={() => setPage(2)}>
                  {theme.labelAction}
                  <Arrow />
                </button>
              </>
            ) : page === 1 ? (
              <div className="sample-list">
                <strong>On the menu</strong>
                {theme.menu.map(({ name: item, detail: note, price }) => (
                  <div key={item}>
                    <b>{item}</b>
                    <b>
                      {item === "Pizza" || item === "Gelato" ? "from " : ""}
                      {rupees(price)}
                    </b>
                    <p>{note}</p>
                  </div>
                ))}
                <button className="concept-action" onClick={() => setPage(2)}>
                  {theme.labelAction}
                  <Arrow />
                </button>
              </div>
            ) : (
              <Checkout theme={brand.theme} selection={selection} />
            )}
          </div>
          <div className="sample-photo">
            <img
              src={`/photos/${shot}.webp`}
              alt={shot === "beans" ? "Freshly roasted coffee beans" : theme.alt}
              width={508}
              height={508}
              loading="lazy"
            />
          </div>
        </div>
      </div>
    );
  }
  return (
    <div className="concept">
      <div className="concept-tools">
        <span>Interactive concept</span>
        <button className="size-mode" aria-pressed={phone} onClick={() => setPhone(!phone)}>
          {phone ? "Desktop" : "Phone"} view
        </button>
        <button
          className="expand"
          aria-haspopup="dialog"
          onClick={() => {
            setOpen(true);
            dialog.current?.showModal();
          }}
        >
          Full screen <Arrow />
        </button>
      </div>
      <div className={phone ? "frame narrow" : "frame"}>{display()}</div>
      <dialog
        className="wide-sample"
        ref={dialog}
        aria-label={name + " website preview"}
        onClose={() => setOpen(false)}
      >
        <div className="concept-tools">
          <span>Concept preview</span>
          {project && (
            <Link
              href="/#studio"
              onClick={() => {
                setBrand((current) => ({ ...brand, name: current.name }));
                dialog.current?.close();
              }}
            >
              Use this style <Arrow />
            </Link>
          )}
          <button onClick={() => dialog.current?.close()}>Close ×</button>
        </div>
        {open && display()}
      </dialog>
    </div>
  );
}
