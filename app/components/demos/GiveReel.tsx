"use client";
/* eslint-disable @next/next/no-img-element */

import { useEffect, useRef, useState, type CSSProperties, type ReactNode, type RefObject } from "react";
import { reduced } from "../exhibits/kit";
import { Reel, type ReelScene } from "./CpcReel";
import "./givereel.css";

/* A short reel of the Give 2025 donation page. Each scene is rebuilt in code from the live page
   (same copy, colors and shapes), not a screenshot. It plays on its own. */

const H = "/work/giving-tuesday/hero";
const d = (n: number) => ({ "--d": n }) as CSSProperties;

/** Steps through moments (in ms) on a clock that stops while the reel is paused. Reduced motion jumps to the end. */
function useSteps(marks: number[], ref: RefObject<HTMLElement | null>) {
  const [step, setStep] = useState(0);
  const at = useRef(marks);
  useEffect(() => {
    if (reduced()) { setStep(at.current.length); return; }
    let t = 0;
    const id = setInterval(() => {
      if (ref.current?.closest(".paused, .is-paused")) return;
      t += 100;
      setStep(at.current.filter((m) => m <= t).length);
    }, 100);
    return () => clearInterval(id);
  }, [ref]);
  return step;
}

const Ring = ({ c, w, x, y, s, n = 0 }: { c: string; w: number; x: number; y: number; s: number; n?: number }) => (
  <i className="gv-ring" style={{ left: `${x}cqw`, top: `${y}cqw`, width: `${s}cqw`, height: `${s}cqw`, border: `${w}cqw solid ${c}`, ...d(n) }} />
);
const Heart = () => <svg viewBox="0 0 24 24" className="gv-heart" aria-hidden="true"><path d="M12 21 3.6 12.6a5.6 5.6 0 0 1 8-7.9l.4.4.4-.4a5.6 5.6 0 0 1 8 7.9Z" fill="currentColor" /></svg>;
const Cursor = ({ className }: { className: string }) => (
  <svg className={"gv-cursor " + className} viewBox="0 0 24 24" aria-hidden="true"><path d="M4 2 L4 19 L8.6 14.8 L11.6 21.6 L14.6 20.3 L11.6 13.6 L18 13.6 Z" fill="#111" stroke="#fff" strokeWidth="1.4" strokeLinejoin="round" /></svg>
);

/* ---------- 1 · the hero and live progress ---------- */
function Hero() {
  const ref = useRef<HTMLDivElement>(null);
  const step = useSteps(Array.from({ length: 20 }, (_, i) => 900 + i * 80), ref);
  const p = 1 - Math.pow(1 - step / 20, 3);
  return (
    <div className="gv-hero" ref={ref}>
      <div className="gv-copy">
        <small className="cr-up" style={d(0)}>YAI GIVE 2025</small>
        <b className="cr-up" style={d(1)}>Be the <em>power</em><br />behind possibility.</b>
      </div>
      <div className="gv-art">
        <img className="gv-face a cr-pop" style={d(2)} src={`${H}/leon.jpg`} alt="" />
        <img className="gv-face b cr-pop" style={d(4)} src={`${H}/suzy.jpg`} alt="" />
        <img className="gv-face c cr-pop" style={d(5)} src={`${H}/connor.jpg`} alt="" />
        <Ring c="#f8971d" w={0.28} x={3.7} y={19.5} s={6.6} n={7} />
        <Ring c="#fff" w={0.28} x={25.5} y={5.6} s={1.9} n={8} />
        <Ring c="#00a1d0" w={0.28} x={30.2} y={8.3} s={4.2} n={9} />
      </div>
      <div className="gv-prog cr-up" style={d(4)}>
        <p><b>${Math.round(270125 * p).toLocaleString("en-US")}</b> raised of <b>$300,000</b> goal</p>
        <span><i style={{ width: `${90.04 * p}%` }} /></span>
        <p>{Math.round(223 * p)} gifts</p>
      </div>
    </div>
  );
}

/* ---------- 2 · the donation card: switch to monthly, pick the suggested amount ---------- */
function Donate() {
  const ref = useRef<HTMLDivElement>(null);
  const step = useSteps([1900, 3500], ref);
  const monthly = step > 0, picked = step > 1;
  const amounts = monthly ? [10, 25, 50, 100, 200, 300] : [50, 100, 200, 300, 500, 1000];
  return (
    <div className="gv-donate" ref={ref}>
      <div className="gv-card cr-up" style={d(0)}>
        <h4>Be a part of the change.</h4>
        <div className={"gv-tog" + (monthly ? " m" : "")}><i /><span>Give once</span><span>Monthly <Heart /></span></div>
        <p>Choose an amount to donate <b>{monthly ? "monthly" : "one-time"}</b></p>
        <div className="gv-amts" key={monthly ? "m" : "o"}>
          {amounts.map((a, i) => (
            <span key={a} className={i === 0 && picked ? "on" : ""}>${a.toLocaleString("en-US")}{i === 0 && <small><Heart /> SUGGESTED</small>}</span>
          ))}
        </div>
        <div className="gv-custom"><span>$</span><b>{picked ? "10.00" : ".00"}</b></div>
        <div className={"gv-btn" + (picked ? " go" : "")}>{picked ? "Donate monthly" : "Choose an amount"}</div>
      </div>
      <Cursor className="donate" />
    </div>
  );
}

/* ---------- 3 · three people, each in their own color ---------- */
const PEOPLE = [
  { k: "suzy", h: "Navigating Life with Meta Glasses", p: "Suzy McCabe once felt overwhelmed by technology. Now, her Meta Glasses help her read her schedule aloud, call family, check the weather, and explore her neighborhood.", q: "“Hey Meta, take me to The Village Bookstore in Pleasantville.”", rings: ["#004575", "#fff", "#00a1d0"] },
  { k: "connor", h: "Building Confidence with Visual Supports", p: "Connor Shea, a 17-year-old student at Manhattan Star Academy, uses a Video Visual Scene Display (VvSD) to support communication and build independence.", q: "“It helped me with the tools to shop and I felt more confident.”", rings: ["#004575", "#00a1d0", "#f8971d"] },
  { k: "leon", h: "Medication Independence with PillDrill", p: "Leon Owens uses PillDrill, a medication management system, to take his meds independently, something he once relied on staff to do.", q: "“It’s helping me get ready to live independently…one day, I hope to have my own place.”", rings: ["#00a1d0", "#f8971d", "#fff"] },
];
function Stories() {
  const ref = useRef<HTMLDivElement>(null);
  const i = Math.min(2, useSteps([2900, 5800], ref));
  return (
    <div className="gv-stories" ref={ref}>
      <div className="gv-track" style={{ transform: `translateY(${i * -60}cqw)` }}>
        {PEOPLE.map((s, k) => (
          <section key={s.k} className={`gv-band ${s.k}` + (k <= i ? " in" : "")}>
            <div><h4>{s.h}</h4><p>{s.p}</p><p className="q">{s.q}</p></div>
            <div className="gv-portrait">
              <img src={`${H}/${s.k}.jpg`} alt="" />
              <Ring c={s.rings[0]} w={0.4} x={24} y={2} s={5} />
              <Ring c={s.rings[1]} w={0.3} x={1} y={22} s={6.4} />
              <Ring c={s.rings[2]} w={0.8} x={22.6} y={19} s={9} />
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}

/* ---------- 4 · the second ask ---------- */
function Closing() {
  const ref = useRef<HTMLDivElement>(null);
  const step = useSteps([2000, 3400], ref);
  const i = [0, 1, 2][step];
  const v = ["50", "25", "10"][i];
  return (
    <div className="gv-close" ref={ref}>
      <h4 className="cr-up" style={d(0)}><em>The Power of Connection</em> Starts With You</h4>
      <p className="cr-up lead" style={d(1)}>Your support helps people with I/DD access life-changing technology. From smart glasses to visual apps, and medication tools, these innovations build independence, confidence, and connection.</p>
      <div className="gv-box cr-up" style={d(3)}>
        <p>Donate today to help more individuals like Suzy, Connor, and Leon shape their futures.</p>
        <div className="gv-amt"><sup>$</sup><span key={v}>{v}</span><small>USD</small></div>
        <div className="gv-seg"><i style={{ transform: `translateX(${i * 100}%)` }} />{["$50", "$25", "$10", "Other"].map((t, k) => <span key={t} className={k === i ? "on" : ""}>{t}</span>)}</div>
        <small className="gv-lbl">Frequency</small>
        <div className="gv-sel">One-time <em>⌄</em></div>
        <div className="gv-btn sq">Donate</div>
      </div>
    </div>
  );
}

const URL = "campaign/736849/donate";
export const SCENES: ReelScene[] = [
  { id: "hero", url: URL, title: "Progress before the ask", line: "The campaign line, the three people behind it, and a live bar showing how close the goal is.", Body: Hero as () => ReactNode, dur: 5200 },
  { id: "donate", url: URL, title: "Give in seconds", line: "The form sits above the stories. Monthly is one tap away, and lowers the suggested amount to $10.", Body: Donate, dur: 5800 },
  { id: "stories", url: URL, title: "Three people, three color bands", line: "Suzy, Connor and Leon each get a band of their own, with a quote in their words.", Body: Stories, dur: 9000 },
  { id: "close", url: URL, title: "A second ask at the end", line: "Anyone who read to the bottom can give right there, without scrolling back up.", Body: Closing, dur: 5200 },
];

export default function GiveReel() {
  return <Reel scenes={SCENES} theme="gv" />;
}
