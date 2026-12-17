"use client";
import { useEffect } from "react";
import { usePathname } from "next/navigation";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

// All page-wide animation lives here: reveals, split-text, scroll progress, scrubbed words, parallax,
// marquee speed-up, pinned sideways showcase, custom cursor, magnetic buttons, card tilt, sticker drift.
// Re-runs on every route change and cleans up after itself.
export default function Motion() {
  const path = usePathname();

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const $$ = <T extends HTMLElement>(s: string) => Array.from(document.querySelectorAll<T>(s));
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const fine = matchMedia("(hover: hover) and (pointer: fine)").matches;
    const off: Array<() => void> = [];
    document.documentElement.classList.add("js"); // re-assert: a dev hot-reload can reset <html> classes

    // every page starts at the top: on route change and on reload (no browser scroll restoration)
    history.scrollRestoration = "manual";
    const html = document.documentElement;
    html.style.scrollBehavior = "auto"; // skip the smooth-scroll animation for this jump
    window.scrollTo(0, 0);
    html.style.scrollBehavior = "";
    // Next resets restoration to "auto", so set it again just before a reload/leave: the reloaded page then opens at the top
    const manual = () => (history.scrollRestoration = "manual");
    addEventListener("pagehide", manual);
    off.push(() => removeEventListener("pagehide", manual));

    // reveal on scroll (CSS does the animation; we just add .in), staggered among siblings
    $$(".rv").forEach(el =>
      el.style.setProperty("--d", Math.min(Array.from(el.parentElement?.children ?? []).indexOf(el), 4) * 0.09 + "s")
    );
    const io = new IntersectionObserver(
      es =>
        es.forEach(e => {
          if (e.isIntersecting) {
            e.target.classList.add("in");
            io.unobserve(e.target);
          }
        }),
      { threshold: 0.12 }
    );
    $$(".rv,.split").forEach(el => io.observe(el));
    off.push(() => io.disconnect());
    if (reduce) {
      $$(".rv,.split").forEach(el => el.classList.add("in"));
      return () => off.forEach(f => f());
    }

    const ctx = gsap.context(() => {
      // top progress bar
      gsap.to(".progress", { scaleX: 1, ease: "none", scrollTrigger: { start: 0, end: "max", scrub: 0.2 } });

      // words light up as you scroll past
      $$(".scrub").forEach(el =>
        gsap.to(el.querySelectorAll(".sw"), {
          opacity: 1,
          stagger: 0.1,
          ease: "none",
          scrollTrigger: { trigger: el, start: "top 82%", end: "bottom 55%", scrub: true },
        })
      );

      // simple scroll parallax: <el data-speed="0.3">
      $$("[data-speed]").forEach(el =>
        gsap.to(el, {
          y: () => Number(el.dataset.speed) * -160,
          ease: "none",
          scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: true },
        })
      );

      // marquees run faster while you scroll fast
      const anims = $$(".mq-track").map(t => t.getAnimations()[0]).filter(Boolean);
      if (anims.length) {
        let vel = 0;
        ScrollTrigger.create({ onUpdate: s => (vel = s.getVelocity()) });
        const tick = () => {
          vel *= 0.9;
          const r = 1 + Math.min(Math.abs(vel) / 400, 6);
          anims.forEach(a => (a.playbackRate = r));
        };
        gsap.ticker.add(tick);
        off.push(() => gsap.ticker.remove(tick));
      }

      if (fine) {
        // cursor blob with optional label (data-cursor="View")
        const c = document.createElement("div");
        c.className = "cursor";
        c.setAttribute("aria-hidden", "true");
        const lab = document.createElement("span");
        c.append(lab);
        document.body.append(c);
        gsap.set(c, { xPercent: -50, yPercent: -50 });
        const qx = gsap.quickTo(c, "x", { duration: 0.4, ease: "power3" });
        const qy = gsap.quickTo(c, "y", { duration: 0.4, ease: "power3" });
        const move = (e: PointerEvent) => {
          qx(e.clientX);
          qy(e.clientY);
          c.classList.add("show");
          const t = (e.target as HTMLElement).closest<HTMLElement>("[data-cursor],a,button,summary,label");
          c.classList.toggle("on", !!t);
          c.classList.toggle("lab", !!t?.dataset.cursor);
          lab.textContent = t?.dataset.cursor ?? "";
        };
        addEventListener("pointermove", move);
        off.push(() => {
          removeEventListener("pointermove", move);
          c.remove();
        });

        // magnetic buttons
        $$(".btn,[data-magnetic]").forEach(b => {
          const x = gsap.quickTo(b, "x", { duration: 0.5, ease: "elastic.out(1,.5)" });
          const y = gsap.quickTo(b, "y", { duration: 0.5, ease: "elastic.out(1,.5)" });
          const m = (e: PointerEvent) => {
            const r = b.getBoundingClientRect();
            x((e.clientX - r.left - r.width / 2) * 0.3);
            y((e.clientY - r.top - r.height / 2) * 0.4);
          };
          const l = () => {
            x(0);
            y(0);
          };
          b.addEventListener("pointermove", m);
          b.addEventListener("pointerleave", l);
          off.push(() => {
            b.removeEventListener("pointermove", m);
            b.removeEventListener("pointerleave", l);
          });
        });

        // 3D tilt on cards
        $$(".tilt").forEach(el => {
          const m = (e: PointerEvent) => {
            const r = el.getBoundingClientRect();
            gsap.to(el, {
              rotateY: ((e.clientX - r.left) / r.width - 0.5) * 12,
              rotateX: -((e.clientY - r.top) / r.height - 0.5) * 12,
              transformPerspective: 900,
              duration: 0.4,
            });
          };
          const l = () => gsap.to(el, { rotateX: 0, rotateY: 0, duration: 0.7, ease: "elastic.out(1,.6)" });
          el.addEventListener("pointermove", m);
          el.addEventListener("pointerleave", l);
          off.push(() => {
            el.removeEventListener("pointermove", m);
            el.removeEventListener("pointerleave", l);
          });
        });

        // stickers drift with the mouse
        const st = $$("[data-depth]").map(el => ({
          d: Number(el.dataset.depth),
          x: gsap.quickTo(el, "x", { duration: 0.8, ease: "power3" }),
          y: gsap.quickTo(el, "y", { duration: 0.8, ease: "power3" }),
        }));
        if (st.length) {
          const m = (e: PointerEvent) => {
            const nx = e.clientX / innerWidth - 0.5;
            const ny = e.clientY / innerHeight - 0.5;
            st.forEach(s => {
              s.x(nx * s.d * 60);
              s.y(ny * s.d * 60);
            });
          };
          addEventListener("pointermove", m);
          off.push(() => removeEventListener("pointermove", m));
        }
      }
    });
    off.push(() => ctx.revert());

    // pinned sideways showcase (desktop only; phones keep the stacked grid)
    const hs = document.querySelector<HTMLElement>(".hs");
    const track = hs?.querySelector<HTMLElement>(".hs-track");
    if (hs && track) {
      const mm = gsap.matchMedia();
      mm.add("(min-width: 861px)", () => {
        hs.classList.add("hs-on");
        const dist = () => Math.max(0, track.scrollWidth - innerWidth);
        // section height = sideways distance + one screen, so the sticky inner panel stays put while we scrub
        const size = () => (hs.style.height = dist() + innerHeight + "px");
        size();
        const st = { trigger: hs, start: "top top", end: "bottom bottom", invalidateOnRefresh: true, onRefreshInit: size };
        gsap.to(track, { x: () => -dist(), ease: "none", scrollTrigger: { ...st, scrub: 1 } });
        gsap.to(".hs-bar i", { scaleX: 1, ease: "none", scrollTrigger: { ...st, scrub: true } });
        return () => {
          hs.classList.remove("hs-on");
          hs.style.height = "";
        };
      });
      off.push(() => mm.revert());
    }

    document.fonts?.ready.then(() => ScrollTrigger.refresh());
    return () => off.forEach(f => f());
  }, [path]);

  return null;
}
