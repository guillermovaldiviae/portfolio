"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Central Park Challenge 2027 navigation, in motion.
 * The page narrows from desktop to phone width: Donate stays pinned, "Event Day"
 * slides into the menu, and "Get Involved" becomes "Explore", one menu that now
 * holds every page. Colors, type weight, the tri-color strip and the menu's
 * orange top edge match the live Classy build.
 *
 * Plays on its own when it scrolls into view. Each step can also be picked by hand.
 * With reduced motion it does not autoplay and changes without animating.
 */

const C = {
  deep: "#004575",
  text: "#00365b",
  orange: "#f26322",
  gold: "#f8971d",
  sky: "#00a1d0",
};

type Step = { id: string; label: string; wide: boolean; open: "" | "gi" | "explore"; ms: number; say: string };

const STEPS: Step[] = [
  { id: "desk", label: "Desktop", wide: true, open: "", ms: 1100, say: "Desktop: Donate on the left, then Event Day and Get Involved." },
  { id: "gi", label: "Get Involved", wide: true, open: "gi", ms: 2200, say: "Get Involved opens four ways to support: Fundraise, Volunteer, Sponsorships, Share CPC." },
  { id: "rest", label: "", wide: true, open: "", ms: 500, say: "" },
  { id: "fold", label: "Collapse", wide: false, open: "", ms: 1900, say: "At phone width, Donate stays put. Event Day slides into the menu and Get Involved becomes Explore." },
  { id: "explore", label: "Explore", wide: false, open: "explore", ms: 3000, say: "Explore holds every page: Event Day first, then the four ways to support." },
  { id: "rest2", label: "", wide: false, open: "", ms: 500, say: "" },
  { id: "back", label: "", wide: true, open: "", ms: 1700, say: "Back to desktop." },
];

const GI = ["Fundraise", "Volunteer", "Sponsorships", "Share CPC"];

const prefersReduced = () => typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

export default function CpcNavMotion() {
  const [i, setI] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [still, setStill] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const started = useRef(false);

  // Start playing the first time it scrolls into view (unless reduced motion).
  useEffect(() => {
    const r = prefersReduced();
    setStill(r);
    const el = root.current;
    if (!el || r) return;
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting && !started.current) { started.current = true; setPlaying(true); }
    }, { threshold: 0.4 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!playing) return;
    const t = setTimeout(() => setI((n) => (n + 1) % STEPS.length), STEPS[i].ms);
    return () => clearTimeout(t);
  }, [i, playing]);

  const s = STEPS[i];
  const pick = (id: string) => { setPlaying(false); setI(STEPS.findIndex((x) => x.id === id)); };
  const shown = STEPS.filter((x) => x.label);
  const active = s.label ? s.id : s.wide ? "desk" : "fold";

  return (
    <div ref={root} className={`cnm ${still ? "still" : ""}`}>
      <style>{CSS}</style>

      <div className="cnm-stage">
        <div className={`cnm-site ${s.wide ? "wide" : "narrow"}`} aria-hidden="true">
          {/* Classy's own header row */}
          <div className="cnm-head">
            <div className="cnm-logo"><b>YAI</b><span>Central Park</span><span>Challenge</span></div>
            <div className="cnm-tools"><i /><i /><i className="sq" /></div>
          </div>

          {/* The custom nav */}
          <div className="cnm-nav">
            <span className="cnm-donate">Donate</span>
            <div className="cnm-links">
              <span className="cnm-link ed">Event Day</span>
              <span className={`cnm-link gi ${s.open === "gi" ? "on" : ""}`}>
                <span className="w gi-w">Get Involved</span>
                <span className="w ex-w">Explore</span>
                <span className="car">{s.open ? "▴" : "▾"}</span>
              </span>
            </div>

            <div className={`cnm-menu ${s.open === "gi" ? "show" : ""}`}>
              {GI.map((t, k) => <span key={t} style={{ transitionDelay: s.open === "gi" ? `${80 + k * 60}ms` : "0ms" }}>{t}</span>)}
            </div>
            <div className={`cnm-menu mob ${s.open === "explore" ? "show" : ""}`}>
              <span className="moved" style={{ transitionDelay: s.open === "explore" ? "80ms" : "0ms" }}>Event Day<em>from the bar</em></span>
              {GI.map((t, k) => <span key={t} style={{ transitionDelay: s.open === "explore" ? `${160 + k * 60}ms` : "0ms" }}>{t}</span>)}
            </div>
          </div>

          {/* Page underneath, as a wireframe */}
          <div className="cnm-page">
            <div className="cnm-hero">
              <div className="p a" /><div className="p b" /><div className="p c" />
            </div>
            <div className="cnm-card"><i /><b /><b className="s" /></div>
          </div>
        </div>
      </div>

      <div className="cnm-bar">
        <button type="button" className="cnm-play" onClick={() => setPlaying((p) => !p)} aria-pressed={playing}>
          {playing ? "Pause" : "Play"}
        </button>
        <div className="cnm-steps" role="group" aria-label="Jump to a step">
          {shown.map((x, k) => (
            <button key={x.id} type="button" aria-pressed={active === x.id} onClick={() => pick(x.id)}>
              <small>{k + 1}</small>{x.label}
            </button>
          ))}
        </div>
      </div>
      <p className="cnm-say" aria-live="polite">{s.say || STEPS[Math.max(0, i - 1)].say}</p>
    </div>
  );
}

const CSS = `
.cnm { --ease: cubic-bezier(.65,0,.35,1); --font: Mulish, var(--font-open-sans), "Open Sans", system-ui, sans-serif; }
.cnm-stage { background: #141416; border: 1px solid rgba(255,255,255,.08); border-radius: 14px; padding: 22px; display: flex; justify-content: center; overflow: hidden; }
.cnm-site { background: #fff; border-radius: 10px; overflow: visible; font-family: var(--font); color: ${C.deep}; width: 100%; max-width: 860px; transition: max-width 1.4s var(--ease); box-shadow: 0 20px 50px rgba(0,0,0,.45); position: relative; }
.cnm-site.narrow { max-width: 300px; }

.cnm-head { display: flex; align-items: center; justify-content: space-between; padding: 12px 18px 10px; }
.cnm-logo { display: grid; line-height: .95; font-weight: 900; text-transform: uppercase; font-size: 9px; letter-spacing: .02em; }
.cnm-logo b { font-size: 15px; color: ${C.text}; }
.cnm-logo span:nth-child(2) { color: ${C.sky}; }
.cnm-logo span:nth-child(3) { color: ${C.text}; }
.cnm-tools { display: flex; gap: 8px; }
.cnm-tools i { width: 44px; height: 14px; border-radius: 4px; background: #e9edf1; }
.cnm-tools i.sq { width: 14px; }

.cnm-nav { position: relative; display: flex; align-items: stretch; gap: 8px; padding: 0 18px 3px; min-height: 54px; box-shadow: 0 4px 18px rgba(0,69,117,.12); z-index: 2; }
.cnm-nav::after { content: ""; position: absolute; left: 0; right: 0; bottom: 0; height: 3px; background: linear-gradient(90deg, ${C.orange} 0 33.33%, ${C.gold} 33.33% 66.66%, ${C.sky} 66.66% 100%); }
.cnm-donate { align-self: center; margin-right: auto; background: ${C.gold}; color: ${C.text}; font-weight: 800; font-size: 13px; padding: 8px 20px; border-radius: 999px; transition: padding 1.4s var(--ease), font-size 1.4s var(--ease); }
.narrow .cnm-donate { padding: 7px 16px; font-size: 12px; }

.cnm-links { display: flex; align-items: stretch; }
.cnm-link { display: flex; align-items: center; padding: 0 16px; font-weight: 800; font-size: 14px; border-bottom: 4px solid transparent; white-space: nowrap; transition: background .25s, color .25s, border-color .25s; }
.cnm-link.on { background: ${C.deep}; color: #fff; border-bottom-color: ${C.orange}; }
.cnm-link .car { margin-left: 6px; }

/* Event Day: slides right into the menu, then is gone */
.cnm-link.ed { max-width: 140px; overflow: hidden; transition: max-width .7s var(--ease) .35s, padding .7s var(--ease) .35s, opacity .45s ease .25s, transform .6s var(--ease) .2s; }
.narrow .cnm-link.ed { max-width: 0; padding: 0; opacity: 0; transform: translateX(60px); }

/* Get Involved -> Explore: the word swaps in place */
.cnm-link.gi { position: relative; }
.cnm-link.gi .w { display: inline-block; transition: opacity .35s ease, transform .45s var(--ease); }
.cnm-link.gi .gi-w { transition-delay: .55s; }
.cnm-link.gi .ex-w { position: absolute; left: 16px; opacity: 0; transform: translateY(10px); transition-delay: .7s; }
.narrow .cnm-link.gi .gi-w { opacity: 0; transform: translateY(-10px); }
.narrow .cnm-link.gi .ex-w { opacity: 1; transform: none; }
.cnm-link.gi .gi-w { width: 92px; white-space: nowrap; overflow: hidden; }
.narrow .cnm-link.gi .gi-w { width: 56px; transition: opacity .35s ease .55s, transform .45s var(--ease) .55s, width .45s var(--ease) .55s; }
.wide .cnm-link.gi .gi-w { transition: opacity .35s ease .3s, transform .45s var(--ease) .3s, width .5s var(--ease); }

/* Menus */
.cnm-menu { position: absolute; right: 18px; top: calc(100% + 0px); width: 190px; padding: 6px 0; background: #fff; border-top: 4px solid ${C.orange}; border-radius: 0 0 8px 8px; box-shadow: 0 14px 28px rgba(0,69,117,.22); clip-path: inset(0 0 100% 0); transition: clip-path .32s cubic-bezier(.2,.8,.2,1); pointer-events: none; }
.cnm-menu.mob { right: 10px; width: 200px; }
.cnm-menu.show { clip-path: inset(0 0 -40px 0); }
.cnm-menu span { display: flex; align-items: baseline; justify-content: space-between; gap: 8px; padding: 9px 18px 7px; font-weight: 800; font-size: 13px; opacity: 0; transform: translateY(-6px); transition: opacity .25s ease, transform .3s var(--ease); }
.cnm-menu.show span { opacity: 1; transform: none; }
.cnm-menu .moved { box-shadow: inset 3px 0 0 ${C.orange}; background: #fff4ec; }
.cnm-menu .moved em { font-style: normal; font-weight: 700; font-size: 9.5px; letter-spacing: .04em; text-transform: uppercase; color: ${C.orange}; }

/* Wireframe page */
.cnm-page { padding: 16px 18px 20px; display: grid; gap: 12px; }
.cnm-hero { display: grid; grid-template-columns: 2fr 1fr 1.3fr; column-gap: 8px; height: 150px; transition: height 1.4s var(--ease), grid-template-columns 1.4s var(--ease), column-gap 1.4s var(--ease); }
.narrow .cnm-hero { height: 120px; grid-template-columns: 1fr 0fr 0fr; column-gap: 0; }
.cnm-hero .p { min-width: 0; transition: opacity .8s ease; }
.narrow .cnm-hero .b, .narrow .cnm-hero .c { opacity: 0; }
.cnm-hero .p { border-radius: 12px; background: #dfe7ee; }
.cnm-hero .b { background: #e8eef3; } .cnm-hero .c { background: #d6e1ea; }
.cnm-card { background: ${C.deep}; border-radius: 12px; padding: 14px 16px; display: grid; gap: 7px; }
.cnm-card i { width: 54px; height: 4px; border-radius: 2px; background: linear-gradient(90deg, ${C.orange} 0 33%, ${C.gold} 33% 66%, ${C.sky} 66%); }
.cnm-card b { height: 10px; width: 60%; border-radius: 3px; background: rgba(255,255,255,.85); }
.cnm-card b.s { width: 38%; background: rgba(255,255,255,.4); }

/* Controls */
.cnm-bar { display: flex; flex-wrap: wrap; align-items: center; gap: 10px; margin-top: 14px; }
.cnm-play, .cnm-steps button { font: inherit; font-size: 13px; color: var(--fg, #fff); background: transparent; border: 1px solid rgba(255,255,255,.15); border-radius: 999px; padding: 6px 14px; cursor: pointer; transition: border-color .2s, color .2s; }
.cnm-play[aria-pressed="true"] { border-color: var(--accent, ${C.sky}); }
.cnm-steps { display: flex; gap: 6px; flex-wrap: wrap; }
.cnm-steps button small { opacity: .55; margin-right: 6px; font-variant-numeric: tabular-nums; }
.cnm-steps button[aria-pressed="true"] { border-color: var(--accent, ${C.sky}); color: var(--accent, ${C.sky}); }
.cnm-play:focus-visible, .cnm-steps button:focus-visible { outline: 2px solid var(--accent, ${C.sky}); outline-offset: 2px; }
.cnm-say { margin: 10px 0 0; font-size: 14px; color: var(--muted, #a1a1aa); min-height: 2.6em; }

.cnm.still *, .cnm.still *::before, .cnm.still *::after { transition: none !important; }
@media (max-width: 640px) {
  .cnm-stage { padding: 12px; }
  .cnm-site.narrow { max-width: 260px; }
}
`;
