"use client";
/* eslint-disable @next/next/no-img-element */

import { useEffect, useRef, useState, type CSSProperties } from "react";
import { reduced, useSeen } from "../exhibits/kit";
import { Pic } from "./CpcReel";
import "./cpc26reel.css";

const A = "https://assets.classy.org/38764336/";
const L = "/work/central-park-challenge/";
const B = `${L}40th/`;

/* ---------------- The banner: the 40th logo writes itself onto the crowd ---------------- */

// Each line of the logo, as a band of the image (top and bottom in % of its height).
const LINES: [number, number, number, number][] = [
  // top, bottom, delay (ms), duration (ms)
  [0, 37, 300, 1300],
  [37, 56, 1500, 1100],
  [56, 84, 2500, 1200],
  [84, 100, 3600, 900],
];

export function Cpc40Banner() {
  const box = useRef<HTMLDivElement>(null);
  const [run, setRun] = useState(0);
  const [still, setStill] = useState(false);
  useEffect(() => setStill(reduced()), []);
  const move = (e: React.MouseEvent) => {
    const el = box.current;
    if (!el || still) return;
    const r = el.getBoundingClientRect();
    el.style.setProperty("--mx", String((e.clientX - r.left) / r.width - 0.5));
    el.style.setProperty("--my", String((e.clientY - r.top) / r.height - 0.5));
  };
  const leave = () => { box.current?.style.setProperty("--mx", "0"); box.current?.style.setProperty("--my", "0"); };
  return (
    <div ref={box} className={"c40b" + (still ? " still" : "")} onMouseMove={move} onMouseLeave={leave}
      role="img" aria-label="The YAI 40th Central Park Challenge presented by Waymo logo, written line by line over a photo of the crowd walking through Central Park.">
      <div key={run} className="c40b-in">
        <img className="c40b-bg" src={`${B}crowd.jpg`} alt="" />
        <div className="c40b-logo">
          {LINES.map(([t, b, dl, du], i) => (
            <img key={i} src={`${B}logo.png`} alt="" style={{ "--t": `${t}%`, "--b": `${100 - b}%`, "--dl": `${dl}ms`, "--du": `${du}ms` } as CSSProperties} />
          ))}
          <i className="c40b-pen" aria-hidden="true" />
        </div>
      </div>
      {!still && <button type="button" className="c40b-replay" onClick={() => setRun((n) => n + 1)}>↺ Replay</button>}
    </div>
  );
}

/* ---------------- 5.1 · the nav, 2025 to 2026, on a loop ---------------- */

const NAV25 = ["Event Details", "Register", "Fundraise", "Sponsorship Opportunities", "Spread the Word", "Volunteer"];
const WAYS = ["Fundraise", "Volunteer", "Sponsorships", "Regional Events", "Spread the Word"];

export function NavShift() {
  const [ref, seen] = useSeen<HTMLDivElement>(0.4);
  const [y26, setY26] = useState(false);
  const [still, setStill] = useState(false);
  useEffect(() => { if (reduced()) { setStill(true); setY26(true); } }, []);
  useEffect(() => {
    if (!seen || still) return;
    const t = setTimeout(() => setY26((v) => !v), y26 ? 4200 : 2600);
    return () => clearTimeout(t);
  }, [seen, y26, still]);
  return (
    <div ref={ref} className={"c26-shift" + (y26 ? " y26" : "")} role="img"
      aria-label="The Central Park Challenge nav changing from 2025, a row of seven equal links, to 2026: Donate, Event Info, and a Ways to Support menu with Fundraise, Volunteer, Sponsorships, Regional Events (new) and Spread the Word.">
      <div className="c26-shift-lbl" aria-hidden="true">
        <span className={y26 ? "" : "on"}>2025 · seven equal links</span>
        <i>→</i>
        <span className={y26 ? "on" : ""}>2026 · three choices</span>
      </div>
      <div className="c26-shift-bar" aria-hidden="true">
        <span className="dn">Donate</span>
        <div className="l25">{NAV25.map((t, i) => <span key={t} style={{ "--n": i } as CSSProperties}>{t}</span>)}</div>
        <div className="l26"><span>Event Info</span><span className="ws">Ways to Support <em>▾</em></span></div>
        <div className="mn">{WAYS.map((t, i) => <span key={t} style={{ "--n": i } as CSSProperties}>{t}{t === "Regional Events" && <b>New</b>}</span>)}</div>
      </div>
    </div>
  );
}

/* ---------------- 5.2 · the design elements ---------------- */

const COLORS = [
  { name: "Sky", hex: "#00A1D0", role: "Hero and feature bands, the intro headline, a ring" },
  { name: "Navy", hex: "#004575", role: "Headings and body text, FAQ and footer bands, main photo border" },
  { name: "Orange", hex: "#F26322", role: "Accent photo border, small labels, the volunteer button, a ring" },
  { name: "Gold", hex: "#F8971D", role: "The Donate button, card borders, a ring" },
  { name: "Mist", hex: "#F8FBFD", role: "Soft section backgrounds between the bands" },
];

export function Cpc26System() {
  const [ref, seen] = useSeen<HTMLDivElement>(0.3);
  return (
    <div ref={ref} className={"c26-sys" + (seen ? " in" : "")}>
      <div className="c26-sw">
        {COLORS.map((c, i) => (
          <div key={c.hex} className="c26-swc" style={{ "--n": i } as CSSProperties}>
            <i style={{ background: c.hex, borderColor: c.hex === "#F8FBFD" ? "#d9e2ea" : c.hex }} />
            <div><b>{c.name}</b><code>{c.hex}</code><span>{c.role}</span></div>
          </div>
        ))}
      </div>
      <div className="c26-treat">
        <div className="c26-treat-stage">
          <div className="c26-col sky">
            <span className="c26-ph small"><Pic src={`${A}c3b7ddf0-b094-11f1-87ed-0a58a9feac02.webp`} fb={`${L}gallery/face-paint.jpg`} /></span>
            <span className="c26-ph main"><Pic src={`${A}d36949c6-accc-11f1-bb82-0a58a9feac02.webp`} fb={`${L}gallery/runners.jpg`} /></span>
            <i className="c26-ring r1" /><i className="c26-ring r2" /><i className="c26-ring r3" />
          </div>
          <span className="c26-note n1"><b>1</b>Main photo: a circle crop with a navy (or white) border</span>
          <span className="c26-note n2"><b>2</b>Accent photo: smaller, with an orange border</span>
          <span className="c26-note n3"><b>3</b>Three rings: sky, orange and gold</span>
        </div>
        <div className="c26-kit">
          <div className="c26-type"><span>Mulish ExtraBold</span><b>Celebrating 40 Years</b></div>
          <div className="c26-btns"><span className="g">Donate</span><span className="o">Sign Up To Volunteer</span></div>
          <div className="c26-cardmini"><small>Date</small>Saturday, May 30, 2026</div>
        </div>
      </div>
    </div>
  );
}
