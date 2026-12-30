"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { QRCodeSVG } from "qrcode.react";
import { floor, journey, products } from "@/data/demo";
import { Arrow } from "./Shared";
import { useStudio } from "./StudioState";
import { sampleName, themeStyle, palettes, themes, type Theme } from "@/data/studio";
import Feature from "./cinder/Feature";
import Highlights from "./stories/Highlights";
import Dish from "./Dish";
import FoodArt from "./FoodArt";
import MenuBuilder, { BuilderLinks, pizza, gelato } from "./MenuBuilder";
import { describe, type Recipe, sizes, flavours } from "@/data/custom";
import "./demo.css";

const money = (n: number) => "₹" + n.toLocaleString("en-IN");
const sample: number[] = products.map((_, i) => (i === 0 || i === 3 ? 1 : 0));
const groups = ["All", "Coffee", "Food"];

export default function CafeDemo({ standalone = false }: { standalone?: boolean }) {
  const { brand, setBrand } = useStudio();
  const titleName = sampleName(brand);
  const [expanded, setExpanded] = useState(false);
  const [moreFood, setMoreFood] = useState(false);
  const order = useRef<HTMLDivElement>(null);
  const [step, setStep] = useState(0);
  const [orderStage, setOrderStage] = useState(0);
  const [view, setView] = useState<"before" | "after" | "qr">("after");
  const [group, setGroup] = useState("All");
  const [qty, setQty] = useState(sample);
  const [custom, setCustom] = useState<{ recipe: Recipe; count: number }[]>([]);
  const [builder, setBuilder] = useState<{ recipe: Recipe; index?: number } | null>(null);
  const [done, setDone] = useState<number[]>([]);
  const [guests, setGuests] = useState(1);
  const [watch, setWatch] = useState(false);
  const [table, setTable] = useState(3);
  const [address, setAddress] = useState("");
  const stage = useRef<HTMLDivElement>(null);
  const configured = custom.map(({ recipe, count }, i) => ({
    ...describe(recipe),
    id: products.length + i,
    count,
  }));
  const items = [
    ...products.map((p, i) => ({ ...p, id: i, count: qty[i] })).filter((p) => p.count),
    ...configured,
  ];
  const count = items.reduce((sum, item) => sum + item.count, 0);
  function saveRecipe(recipe: Recipe) {
    if (!builder) return;
    // The untouched starter basket is for the guided tour. Preserve any manual edits.
    if (qty === sample && !custom.length) setQty(products.map(() => 0));
    setExpanded(true);
    setMoreFood(false);
    const index = builder.index;
    setCustom((old) =>
      index === undefined
        ? [...old, { recipe, count: 1 }]
        : old.map((p, i) => (i === index ? { ...p, recipe } : p)),
    );
    setGroup("All");
  }
  function openBuilder(recipe: Recipe) {
    if (paid) reset();
    else select(0);
    setBuilder({ recipe });
  }
  function closeBuilder() {
    setBuilder(null);
    const url = new URL(location.href);
    if (standalone && url.searchParams.has("menu")) {
      url.searchParams.delete("menu");
      history.replaceState(null, "", url);
    }
  }
  useEffect(() => {
    if (!standalone) return;
    const menu = new URLSearchParams(location.search).get("menu");
    if (menu === "pizza" || menu === "gelato") setBuilder({ recipe: menu === "pizza" ? pizza : gelato });
  }, [standalone]);
  function adjustRecipe(index: number, delta: number) {
    setCustom((old) =>
      old
        .map((p, i) => (i === index ? { ...p, count: Math.min(9, p.count + delta) } : p))
        .filter((p) => p.count > 0),
    );
  }
  const total = items.reduce((s, p) => s + p.count * p.price, 0);
  const ready = done.length === items.length;
  const paid = orderStage === 4;
  const status = ["Ordering", ready ? "Ready" : "Cooking", "Ready", "Bill due", "Paid"][orderStage];
  const statuses = floor.map((s, i) => (i === 3 ? status : s));

  useEffect(() => {
    if (location.pathname !== "/demo" || !location.hash.startsWith("#preview=")) return;
    const params = new URLSearchParams(location.hash.slice(1));
    const theme = params.get("style") as Theme;
    const palette = Number(params.get("colour"));
    if (Object.hasOwn(themes, theme) && Number.isInteger(palette) && palettes[palette]) {
      if (!new URLSearchParams(location.search).has("menu")) setExpanded(true);
      setBrand({ theme, palette, name: (params.get("preview") || "").slice(0, 38) });
    }
  }, [setBrand]);
  useEffect(() => {
    const url = new URL("/demo", location.origin);
    url.hash = new URLSearchParams({
      preview: brand.name,
      style: brand.theme,
      colour: String(brand.palette),
    }).toString();
    setAddress(url.href);
  }, [brand]);
  function select(next: number) {
    setWatch(false);
    if (next !== 4) {
      if (next > 0 && !count) setQty(sample);
      if (next !== orderStage) setDone([]);
      setOrderStage(next);
    }
    setTable(3);
    setGuests(1);
    setView("after");
    setStep(next);
  }
  function reset() {
    select(0);
    setCustom([]);
    setBuilder(null);
    setGroup("All");
    setQty(sample);
    setMoreFood(false);
  }
  function showOrder() {
    setExpanded(true);
    requestAnimationFrame(() => {
      order.current?.focus({ preventScroll: true });
      order.current?.scrollIntoView({ block: "start" });
    });
  }
  function play() {
    select(0);
    if (!count) setQty(sample);
    stage.current?.scrollIntoView({ block: "center" });
    setWatch(true);
    setView(custom.length ? "after" : "before");
  }
  // Keep manual navigation and the guided tour on the same ticket.
  useEffect(() => {
    if (!watch) return;
    let timer: number;
    if (view === "before") timer = window.setTimeout(() => setView("qr"), 1800);
    else if (view === "qr") timer = window.setTimeout(() => setView("after"), 2400);
    else if (step === 1 && !ready)
      timer = window.setTimeout(() => setDone([...done, items[done.length].id]), 1100);
    else if (step === 4) timer = window.setTimeout(() => setWatch(false), 3200);
    else
      timer = window.setTimeout(
        () => {
          setStep(step + 1);
          setOrderStage(step + 1);
        },
        step === 1 ? 1300 : 3000,
      );
    return () => clearTimeout(timer);
  }, [watch, step, view, done, ready, qty]);
  useEffect(() => {
    const box = stage.current;
    if (!box || !watch) return;
    const io = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) setWatch(false);
    });
    io.observe(box);
    return () => io.disconnect();
  }, [watch]);
  function change(i: number, delta: number) {
    setQty((old) => old.map((n, k) => (k === i ? Math.max(0, Math.min(9, n + delta)) : n)));
  }
  function next() {
    if (step === 3) setOrderStage(4);
    select(step + 1);
    showOrder();
  }
  const action = (label: string, disabled = false) => (
    <button className="send" disabled={disabled} onClick={next}>
      {label}
      <Arrow angle={0} />
    </button>
  );
  function itemLabel(item: (typeof items)[number]) {
    return (
      <span className="recipe-info">
        {item.count} × {item.name}
        {"recipe" in item && <small className="recipe-detail">{item.detail}</small>}
      </span>
    );
  }
  const title = (
    <>
      Try a <em>sample menu.</em>
    </>
  );
  return (
    <section
      id="demo"
      className={`wrap block demo ${standalone ? "standalone" : ""}`}
      aria-label="Interactive café demo"
    >
      <div className="demo-heading">
        <div>
          {standalone ? <h1>{title}</h1> : <h2>{title}</h2>}
          <p className="lead">
            Turn the pages, build a sundae or try a sample order. No real payments.
          </p>
        </div>
      </div>
      <Highlights />
      <Feature />
      <BuilderLinks featured open={openBuilder} />
      <div className="demo-actions">
        <button
          className="textlink"
          aria-expanded={expanded}
          aria-controls="order"
          onClick={() => {
            if (expanded) {
              setWatch(false);
              setExpanded(false);
            } else showOrder();
          }}
        >
          {expanded ? "Hide order" : custom.length ? "View your order" : "See a sample order"}{" "}
          <Arrow angle={expanded ? -90 : 90} />
        </button>
        <Link href="/contact?need=menu" className="textlink">
          Get a menu quote <Arrow />
        </Link>
      </div>
      <div id="order" className="demo-grid" hidden={!expanded} ref={order} tabIndex={-1}>
        <div className="order-guide">
          <p className="tag">
            Demo · Step {step + 1} of {journey.length}
          </p>
          <h3>{step === 0 && custom.length ? "Your order" : journey[step].title}</h3>
          <p className="explain">
            {step === 0 && (custom.length || qty !== sample)
              ? "Check your items, then send the order to the demo kitchen."
              : journey[step].copy}
          </p>
          <div className="tour-controls">
            {step > 0 && !watch && (
              <button
                className="reset"
                onClick={() => {
                  select(step - 1);
                  showOrder();
                }}
              >
                Back
              </button>
            )}
            {(step === 0 || watch) && (
              <button className="reset" onClick={() => (watch ? setWatch(false) : play())}>
                {watch ? "Pause tour" : "Watch the steps"}
              </button>
            )}
            {!watch && (
              <button className="reset" onClick={reset}>
                Start over
              </button>
            )}
          </div>
          {step === 4 && (
            <Link href="/contact?need=ordering" className="textlink">
              Get a quote for ordering <Arrow />
            </Link>
          )}
        </div>
        <div
          ref={stage}
          style={themeStyle(brand)}
          className={"stage scene-" + step}
          onClickCapture={() => setWatch(false)}
          onKeyDownCapture={() => setWatch(false)}
        >
          <div className="sr" aria-live="polite">
            {journey[step].title}. {journey[step].copy}
          </div>
          <div className="board" key={step}>
            {step === 0 && (
              <>
                <div className="modes" role="group" aria-label="Compare menu designs">
                  {(["after", "before", "qr"] as const).map((mode) => (
                    <button key={mode} aria-pressed={view === mode} onClick={() => setView(mode)}>
                      {mode === "qr" ? "QR code" : mode === "after" ? "Menu" : "Paper menu"}
                    </button>
                  ))}
                </div>
                {view === "before" ? (
                  <div className="old sheet">
                    <b>{titleName}</b>
                    <small>— CAFÉ MENU —</small>
                    {groups.slice(1).map((g) => (
                      <div key={g}>
                        <strong>{g}</strong>
                        {products
                          .filter((p) => p.group === g)
                          .map((p) => (
                            <div key={p.name}>
                              {p.name}
                              <i />
                              {money(p.price)}
                            </div>
                          ))}
                      </div>
                    ))}
                    <div>
                      <strong>Make your own</strong>
                      <div>
                        Pizza
                        <i />
                        from {money(sizes[0].price)}
                      </div>
                      <div>
                        Ice cream
                        <i />
                        from {money(flavours[0].price)}
                      </div>
                    </div>
                    <small>Ask staff about ingredients</small>
                    <button onClick={() => setView("after")}>
                      Try the digital menu <Arrow angle={0} />
                    </button>
                  </div>
                ) : view === "qr" ? (
                  <div className="qr sheet">
                    <h3>Table 04</h3>
                    <p>Scan to try the menu on your phone.</p>
                    {address && (
                      <div className="qr-code">
                        <QRCodeSVG
                          value={address}
                          size={172}
                          marginSize={4}
                          title="Open the sample menu on this device"
                          bgColor="#ffffff"
                          fgColor="#281910"
                        />
                      </div>
                    )}
                    <small>
                      The code shares your preview name and colours. Each device starts a fresh order.
                    </small>
                    <button className="send" onClick={() => setView("after")}>
                      Open menu here <Arrow angle={0} />
                    </button>
                  </div>
                ) : (
                  <div className="sheet modern">
                    <div className="sheet-title">
                      <b>{titleName}</b>
                      <span>Table 04</span>
                    </div>
                    <BuilderLinks open={openBuilder} />
                    {configured.length > 0 && (
                      <div className="custom-lines" aria-label="Custom items">
                        {configured.map((line, i) => (
                          <div key={line.id} className="custom-row">
                            <button
                              aria-label={`Edit ${line.name} ${i + 1}`}
                              onClick={() => setBuilder({ recipe: line.recipe, index: i })}
                            >
                              <FoodArt recipe={line.recipe} />
                              <span>
                                <b>
                                  {line.name} · {money(line.price * line.count)}
                                </b>{" "}
                                <u>Edit</u>
                                <small>{line.detail}</small>
                              </span>
                            </button>
                            <div className="adjust">
                              <button
                                aria-label={`Remove one ${line.name} ${i + 1}`}
                                onClick={() => adjustRecipe(i, -1)}
                              >
                                −
                              </button>
                              <span key={line.count}>{line.count}</span>
                              <button
                                aria-label={`Add one ${line.name} ${i + 1}`}
                                disabled={line.count >= 9}
                                onClick={() => adjustRecipe(i, 1)}
                              >
                                +
                              </button>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                    {configured.length > 0 && !qty.some(Boolean) && (
                      <button
                        className="reset more-food"
                        aria-expanded={moreFood}
                        onClick={() => setMoreFood(!moreFood)}
                      >
                        {moreFood ? "Hide food and drinks" : "Add food or drinks"}
                      </button>
                    )}
                    {(!configured.length || moreFood || qty.some(Boolean)) && (
                      <>
                        <div className="filter" role="group" aria-label="Menu category">
                          {groups.map((g) => (
                            <button key={g} onClick={() => setGroup(g)} aria-pressed={group === g}>
                              {g}
                            </button>
                          ))}
                        </div>
                        <div className="product-list" key={group}>
                          {products.map((p, i) =>
                            group === "All" || group === p.group ? (
                              <div className="product" key={p.name}>
                                <Dish art={p.art} />
                                <div>
                                  <strong>{p.name}</strong>
                                  <small>{p.detail}</small>
                                </div>
                                <b>{money(p.price)}</b>
                                <div className="adjust">
                                  {qty[i] > 0 && (
                                    <>
                                      <button
                                        onClick={() => change(i, -1)}
                                        aria-label={`Remove one ${p.name}`}
                                      >
                                        −
                                      </button>
                                      <span key={qty[i]}>{qty[i]}</span>
                                    </>
                                  )}
                                  <button
                                    disabled={qty[i] >= 9}
                                    onClick={() => change(i, 1)}
                                    aria-label={`Add one ${p.name}`}
                                  >
                                    +
                                  </button>
                                </div>
                              </div>
                            ) : null,
                          )}
                        </div>
                      </>
                    )}
                    {action(count ? `Send to kitchen · ${money(total)}` : "Add an item to start", !count)}
                  </div>
                )}
              </>
            )}
            {step === 1 && (
              <div className="sheet ticket">
                <div className="sheet-title">
                  <b>Kitchen</b>
                  <span>Table 04</span>
                </div>
                <p className="signal">{ready ? "Ready to serve" : "Tap each item when prepared"}</p>
                <div className="prep">
                  {items.map((p) => (
                    <button
                      key={p.id}
                      aria-pressed={done.includes(p.id)}
                      onClick={() =>
                        setDone((old) =>
                          old.includes(p.id) ? old.filter((id) => id !== p.id) : [...old, p.id],
                        )
                      }
                    >
                      {"art" in p ? (
                        <Dish art={p.art} />
                      ) : (
                        <div className="mini">
                          <FoodArt recipe={p.recipe} />
                        </div>
                      )}
                      {itemLabel(p)}
                      <span>{done.includes(p.id) ? "✓" : ""}</span>
                    </button>
                  ))}
                </div>
                <div className="meter">
                  <i style={{ width: (100 * done.length) / items.length + "%" }} />
                </div>
                {action("Alert waiter", !ready)}
              </div>
            )}
            {step === 2 && (
              <div className="sheet waiter">
                <div className="sheet-title">
                  <b>Ready for pickup</b>
                  <span>Table 04</span>
                </div>
                <div className="plan" aria-label="Route from kitchen to table 4">
                  <strong>Kitchen</strong>
                  <svg viewBox="0 0 300 200" preserveAspectRatio="none" aria-hidden="true">
                    <path
                      d="M150 27V65Q150 80 165 80H220"
                      fill="none"
                      stroke="#df541d"
                      strokeWidth="4"
                      strokeDasharray="7 5"
                    />
                  </svg>
                  {floor
                    .map((_, index) => index + 1)
                    .map((n) => (
                      <span key={n} className={n === 4 ? "target" : ""}>
                        {n}
                      </span>
                    ))}
                  <img src="/mug.svg" alt="" />
                </div>
                <p>{items.map((p) => `${p.count} × ${p.name}`).join(" · ")}</p>
                {action("Show the bill")}
              </div>
            )}
            {step === 3 && (
              <div className="sheet ticket receipt">
                <p className="receipt-brand">{titleName}</p>
                <div className="sheet-title">
                  <b>Guest bill</b>
                  <span>Table 04</span>
                </div>
                {items.map((p) => (
                  <p key={p.id}>
                    {itemLabel(p)} <strong>{money(p.count * p.price)}</strong>
                  </p>
                ))}
                <p className="bill-total">
                  Total <strong>{money(total)}</strong>
                </p>
                <div className="split">
                  <label htmlFor="people">Split between</label>
                  <select id="people" value={guests} onChange={(e) => setGuests(Number(e.target.value))}>
                    {[1, 2, 3, 4].map((n) => (
                      <option key={n} value={n}>
                        {n} {n === 1 ? "guest" : "guests"}
                      </option>
                    ))}
                  </select>
                </div>
                <p>
                  {guests === 1 ? "To pay" : "Per guest"}
                  <strong>{money(Math.floor(total / guests))}</strong>
                </p>
                {total % guests > 0 && <small>One guest adds {money(total % guests)} for the balance.</small>}
                {action("Mark sample bill paid")}
              </div>
            )}
            {step === 4 && (
              <div className="sheet owner">
                <div className="sheet-title">
                  <b>Owner view</b>
                  <span>Demo shift</span>
                </div>
                <div className="stats">
                  <div>
                    <small>Occupied</small>
                    <b>{statuses.filter((s) => s !== "Free" && s !== "Paid").length}/10</b>
                  </div>
                  <div>
                    <small>Ready</small>
                    <b>{statuses.filter((s) => s === "Ready").length}</b>
                  </div>
                  <div>
                    <small>Sales</small>
                    <b>{money(paid ? total : 0)}</b>
                  </div>
                </div>
                <div className="tables">
                  {statuses.map((s, i) => (
                    <button key={i} aria-pressed={i === table} onClick={() => setTable(i)} data-state={s}>
                      <b>{i + 1}</b>
                      {s}
                    </button>
                  ))}
                </div>
                <p key={table} role="status">
                  Table {table + 1} · {statuses[table]}{" "}
                  {table === 3 ? `· ${money(total)}${paid ? " received" : ""}` : ""}
                </p>
                <button className="send" onClick={() => (paid ? reset() : select(orderStage))}>
                  {paid ? "Try another order" : "Resume demo"} <Arrow angle={0} />
                </button>
              </div>
            )}
          </div>
          <small className="fiction">Demo only · No real orders or payments</small>
        </div>
      </div>
      {builder && (
        <MenuBuilder
          initial={builder.recipe}
          editing={builder.index !== undefined}
          onClose={closeBuilder}
          onView={() => {
            closeBuilder();
            showOrder();
          }}
          onSave={saveRecipe}
        />
      )}
    </section>
  );
}
