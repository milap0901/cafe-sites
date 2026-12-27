"use client";

import Link from "next/link";
import { original, palettes, themes, type Theme } from "@/data/studio";
import Concept from "./Concept";
import { useStudio } from "./StudioState";
import { Arrow, Star } from "./Shared";

export default function Studio() {
  const { brand, setBrand } = useStudio();

  return (
    <section className="wrap block studio" id="studio">
      <p className="tag">
        <Star />
        Website preview
      </p>
      <h2>
        See <em>your café</em> online.
      </h2>
      <div className="studio-layout">
        <div className="designer">
          <label>
            Café name
            <input
              placeholder="Your café name"
              maxLength={38}
              value={brand.name}
              autoComplete="off"
              onChange={(e) => setBrand({ ...brand, name: e.target.value })}
            />
          </label>
          <fieldset>
            <legend>Website style</legend>
            <div className="style-list">
              {(Object.keys(themes) as Theme[]).map((key) => (
                <button
                  key={key}
                  aria-pressed={key === brand.theme}
                  onClick={() => setBrand({ ...brand, theme: key, palette: themes[key].palette })}
                >
                  {themes[key].label}
                </button>
              ))}
            </div>
          </fieldset>
          <fieldset>
            <legend>Brand colour · {palettes[brand.palette].label}</legend>
            <div className="swatches">
              {palettes.map((c, i) => (
                <button
                  key={c.label}
                  style={{ background: c.ink }}
                  aria-pressed={i === brand.palette}
                  aria-label={c.label}
                  onClick={() => setBrand({ ...brand, palette: i })}
                />
              ))}
            </div>
          </fieldset>
          <div className="designer-actions">
            <Link href="/demo" className="textlink">
              Try my menu <Arrow />
            </Link>
            <button
              className="reset"
              onClick={() => {
                setBrand(original);
              }}
            >
              Reset
            </button>
          </div>
          <Link href="/contact" className="studio-plan">
            Get a quote <Arrow />
          </Link>
        </div>
        <Concept brand={brand} key={brand.theme} />
      </div>
    </section>
  );
}
