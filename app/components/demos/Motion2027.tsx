"use client";
/* eslint-disable @next/next/no-img-element */

import { useEffect, useState, type CSSProperties, type ReactNode } from "react";
import { reduced, useSeen } from "../exhibits/kit";
import "./motion2027.css";

/** True while the element is on screen (not only the first time), so loops pause off screen. */
function useOnScreen<T extends HTMLElement>(threshold = 0.3) {
  const [el, setEl] = useState<T | null>(null);
  const [on, setOn] = useState(false);
  useEffect(() => {
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setOn(e.isIntersecting), { threshold });
    io.observe(el);
    return () => io.disconnect();
  }, [el, threshold]);
  return [setEl, on] as const;
}

/* ================= 2027 at a glance: each page on desktop, then on a phone ================= */

export type GlancePage = { label: string; desktop: string; mobile: string };

export function Glance({ pages, site }: { pages: GlancePage[]; site: string }) {
  const [ref, on] = useOnScreen<HTMLDivElement>(0.35);
  const [held, setHeld] = useState(false);
  const [still, setStill] = useState(false);
  const [i, setI] = useState(0);
  const [mob, setMob] = useState(false);
  useEffect(() => setStill(reduced()), []);
  const playing = on && !held && !still;
  useEffect(() => {
    if (!playing) return;
    const t = setTimeout(() => {
      if (!mob) setMob(true);
      else { setMob(false); setI((n) => (n + 1) % pages.length); }
    }, mob ? 3800 : 4200);
    return () => clearTimeout(t);
  }, [playing, mob, i, pages.length]);
  const p = pages[i];
  return (
    <div ref={ref} className="gl" onMouseEnter={() => setHeld(true)} onMouseLeave={() => setHeld(false)}
      role="img" aria-label={`The 2027 ${site} site, page by page: ${pages.map((x) => x.label).join(", ")}, each shown on desktop and then on a phone.`}>
      <div className={"gl-stage" + (mob ? " mob" : "")}>
        <div className="gl-frame">
          <div className="gl-bar" aria-hidden="true"><i /><i /><i /></div>
          <div className="gl-view">
            <img key={`${i}-${mob}`} className={still ? "" : "go"} src={mob ? p.mobile : p.desktop} alt="" />
          </div>
        </div>
      </div>
      <div className="gl-cap" aria-hidden="true">
        <span className="gl-dots">{pages.map((x, k) => <i key={x.label} className={k === i ? "on" : ""} />)}</span>
        <b>{p.label}</b><span>{mob ? "Phone" : "Desktop"}</span>
      </div>
    </div>
  );
}

/* ================= CPC: four people, four paths, on the 2027 site ================= */

const LANES = [
  { who: "Walker or fundraiser", where: "Landing page", btn: "REGISTER", kind: "solid", tool: "Classy Register", out: "A fundraising page and a team; a t-shirt at $20 raised or given" },
  { who: "Person YAI supports", where: "Choose your path", btn: "Start My Registration", kind: "solid", tool: "FormAssembly", out: "Counted as an attendee, with no public page" },
  { who: "Volunteer", where: "Choose your path", btn: "Sign Up to Volunteer", kind: "line", tool: "FormAssembly", out: "Asked only for role, shift and size" },
  { who: "Parent of a Junior Racer", where: "Choose your path", btn: "Register a Junior Racer", kind: "line", tool: "Microsoft Forms", out: "A medal count, and the least data about the child" },
];

export function CpcJourney() {
  const [ref, on] = useOnScreen<HTMLDivElement>(0.35);
  const [held, setHeld] = useState(false);
  const [step, setStep] = useState(0); // lane index 0–3 animating, 4 = all done
  const [still, setStill] = useState(false);
  useEffect(() => { if (reduced()) { setStill(true); setStep(4); } }, []);
  useEffect(() => {
    if (!on || held || still) return;
    const t = setTimeout(() => setStep((s) => (s + 1) % 5), step === 4 ? 3200 : 2300);
    return () => clearTimeout(t);
  }, [on, held, step, still]);
  return (
    <div ref={ref} className="jr" onMouseEnter={() => setHeld(true)} onMouseLeave={() => setHeld(false)}>
      <div className="jr-head" aria-hidden="true"><span>Who</span><span>On the 2027 site</span><span>Goes to</span><span>Ends up with</span></div>
      <ol className="jr-lanes">
        {LANES.map((l, k) => {
          const state = step === 4 || k < step ? "done" : k === step ? "run" : "wait";
          return (
            <li key={l.who} className={"jr-lane " + state} style={{ "--k": k } as CSSProperties}>
              <i className="jr-line" aria-hidden="true"><i className="jr-dot" /></i>
              <div className="jr-n jr-who"><b>{l.who}</b></div>
              <div className="jr-n jr-btn"><small>{l.where}</small><span className={"cbtn " + l.kind}>{l.btn}</span></div>
              <div className="jr-n jr-tool">{l.tool}</div>
              <div className="jr-n jr-out">{l.out}</div>
            </li>
          );
        })}
      </ol>
    </div>
  );
}

/* ================= Wireframe → finished design ================= */

export function Morph({ wire, src, alt, from, to, ratio }: { wire: ReactNode; src: string; alt: string; from: string; to: string; ratio: string }) {
  const [ref, on] = useOnScreen<HTMLElement>(0.4);
  const [held, setHeld] = useState(false);
  const [done, setDone] = useState(false);
  const [still, setStill] = useState(false);
  useEffect(() => { if (reduced()) { setStill(true); setDone(true); } }, []);
  useEffect(() => {
    if (!on || held || still) return;
    const t = setTimeout(() => setDone((d) => !d), done ? 4200 : 2600);
    return () => clearTimeout(t);
  }, [on, held, done, still]);
  return (
    <figure ref={ref} className={"mo" + (done ? " done" : "")} onMouseEnter={() => setHeld(true)} onMouseLeave={() => setHeld(false)}>
      <div className="mo-stage" style={{ aspectRatio: ratio }}>
        <div className="mo-wire" aria-hidden="true">{wire}</div>
        <img className="mo-img" src={src} alt={alt} />
        <i className="mo-edge" aria-hidden="true" />
      </div>
      <figcaption className="mo-cap">
        <span className={done ? "" : "on"}>{from}</span><i aria-hidden="true">→</i><span className={done ? "on" : ""}>{to}</span>
      </figcaption>
    </figure>
  );
}

const box = (l: number, t: number, w: number, h: number, cls = "", extra?: CSSProperties) => (
  <i className={"mw " + cls} style={{ left: `${l}%`, top: `${t}%`, width: `${w}%`, height: `${h}%`, ...extra }} />
);

/** "Choose your path", as a wireframe laid out exactly like the shipped section. */
export function CypWire() {
  const cards = [17.4, 39.5, 61.6];
  return (
    <>
      {box(14, 2, 72, 98, "panel")}
      {box(17.4, 7.2, 6, 1.2, "dark")}
      {box(17.4, 10.5, 20.5, 4.6, "dark")}
      {box(17.4, 16.8, 35, 1.8)}
      {box(17.4, 20, 27, 1.8)}
      {cards.map((x, k) => (
        <span key={x}>
          {box(x, 25.8, 21, 45.7, "card")}
          {box(x, 25.8, 21, 19.5, "x")}
          {box(x + 1.4, 48.5, k === 0 ? 13 : 9, 2.6, "dark")}
          {box(x + 1.4, 53, 18, 1.6)}
          {box(x + 1.4, 56, 15, 1.6)}
          {box(x + 1.4, 64, k === 0 ? 13.2 : 12.8, 5, k === 0 ? "pill" : "pill line")}
        </span>
      ))}
      {box(17.4, 74, 65.2, 15, "band")}
      {box(17.4, 92, 24, 1.8, "dark")}
    </>
  );
}

/** The first DSP direction: a grid of honorees. */
export function DspWire() {
  return (
    <>
      {box(0, 0, 100, 100, "panel")}
      {box(6, 8, 36, 5, "dark")}
      {box(6, 16, 24, 2.4)}
      {[0, 1, 2].flatMap((c) => [0, 1].map((r) => (
        <span key={`${c}${r}`}>
          {box(6 + c * 30, 26 + r * 37, 27.5, 32, "card")}
          {box(16.5 + c * 30, 30 + r * 37, 6.5, 0, "x c", { aspectRatio: "1", height: "auto" })}
          {box(10 + c * 30, 47 + r * 37, 19.5, 2.4, "dark")}
          {box(12 + c * 30, 51.5 + r * 37, 15.5, 2)}
          {box(15 + c * 30, 55 + r * 37, 9.5, 2.6, "badge")}
        </span>
      )))}
    </>
  );
}

/* ================= Golf: structure first, then the community fills it ================= */

const GSECT = [
  { t: 2.2, h: 12.4, label: "Hero · date, time, place" },
  { t: 14.6, h: 13, label: "Tickets with prices" },
  { t: 27.9, h: 9.9, label: "Schedule" },
  { t: 37.9, h: 8, label: "Kevin’s legacy" },
  { t: 46.3, h: 9.6, label: "DSP celebration" },
  { t: 56.1, h: 7.9, label: "Sponsorship opportunities" },
  { t: 64.2, h: 14.6, label: "Sponsor wall" },
];
// How far to scroll the page (as % of its height) so each section sits near the top of the frame
const GSCROLL = [0, 12.5, 26, 36, 44.5, 54.2, 62.5];

export function GolfStructure({ src }: { src: string }) {
  const [ref, seen] = useSeen<HTMLDivElement>(0.35);
  const [step, setStep] = useState(-1); // -1 skeleton drawing, 0..6 sections filled
  const [still, setStill] = useState(false);
  useEffect(() => { if (reduced()) { setStill(true); setStep(GSECT.length - 1); } }, []);
  useEffect(() => {
    if (!seen || still) return;
    const t = setTimeout(() => setStep((s) => (s >= GSECT.length - 1 ? -1 : s + 1)), step === -1 ? 1800 : step === GSECT.length - 1 ? 3600 : 1500);
    return () => clearTimeout(t);
  }, [seen, step, still]);
  const scroll = step < 0 ? 0 : GSCROLL[step];
  return (
    <div ref={ref} className="gs" role="img" aria-label="Animated: a gray skeleton of the 2027 golf outing landing page appears first, showing its structure (hero with date and place, tickets, schedule, Kevin's legacy, the DSP celebration, sponsorships, sponsor wall). Then each section fills with the real design and photos, from top to bottom.">
      <div className="gs-labels" aria-hidden="true">
        <div className={"gs-phase" + (step < 0 ? " on" : "")}><b>01</b> Structure</div>
        <div className={"gs-phase" + (step >= 0 ? " on" : "")}><b>02</b> Community</div>
        <ol>
          {GSECT.map((s, k) => <li key={s.label} className={k <= step ? "on" : ""}>{s.label}</li>)}
        </ol>
      </div>
      <div className="gs-frame" aria-hidden="true">
        <div className="gs-page" style={{ transform: `translateY(-${scroll}%)` }}>
          <img src={src} alt="" />
          {GSECT.map((s, k) => (
            <div key={s.label} className={"gs-sk" + (k <= step ? " gone" : "")} style={{ top: `${s.t}%`, height: `${s.h}%`, "--k": k } as CSSProperties}>
              <span className="gs-chip">{s.label}</span>
              <i className="b1" /><i className="b2" /><i className="xx" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
