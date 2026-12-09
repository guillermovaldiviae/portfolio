"use client";
/* eslint-disable @next/next/no-img-element */

import { useEffect, useId, useState } from "react";
import { reduced, useSeen } from "../exhibits/kit";
import { PainPalScreens } from "./PainPalHero";
import "./motion2027.css";

/** Steps through a timeline once the element is in view. With reduced motion it jumps to the end. */
function useTimeline(marks: number[]) {
  const [ref, seen] = useSeen<HTMLDivElement>(0.2);
  const [step, setStep] = useState(0);
  useEffect(() => {
    if (!seen) return;
    if (reduced()) { setStep(marks.length); return; }
    const ts = marks.map((ms, i) => setTimeout(() => setStep(i + 1), ms));
    return () => ts.forEach(clearTimeout);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [seen]);
  return [ref, step] as const;
}

/* ============ Central Park Challenge: the photos fall into the 2027 hero grid ============ */

const CPH = "/work/central-park-challenge/hero";
const TILES = [
  { k: "cheer", src: `${CPH}/cheer.jpg`, from: "translate(-38%, -30%) rotate(-9deg) scale(0.7)" },
  { k: "bubbles", src: `${CPH}/bubbles.jpg`, from: "translate(10%, -60%) rotate(7deg) scale(0.6)", pos: "52% 50%" },
  { k: "crowd", src: `${CPH}/crowd.jpg`, from: "translate(40%, -40%) rotate(10deg) scale(0.7)" },
  { k: "family", src: `${CPH}/family.jpg`, from: "translate(55%, 20%) rotate(-8deg) scale(0.7)" },
  { k: "walk", src: `${CPH}/walk.jpg`, from: "translate(30%, 55%) rotate(6deg) scale(0.7)" },
];

export function CpcHero() {
  const [ref, step] = useTimeline([200, 1500, 2100]);
  return (
    <div ref={ref} className={`h-cpc s${step}`} role="img" aria-label="Animated: five photos from the Central Park Challenge fly into the 2027 hero grid, the navy title card slides in, then the date, time and location bar.">
      <div className="h-cpc-grid">
        {TILES.map((t, i) => (
          <div key={t.k} className={`h-tile t-${t.k}`} style={{ ["--from" as string]: t.from, transitionDelay: `${i * 110}ms` }}>
            <img src={t.src} alt="" style={t.pos ? { objectPosition: t.pos } : undefined} />
          </div>
        ))}
        <div className="h-card">
          <i className="tri" />
          <b>2027 YAI Central<br />Park Challenge</b>
        </div>
      </div>
      <div className="h-bar">
        <i className="tri" />
        <div><small>Date</small><b>Saturday, May 22, 2027</b></div>
        <div><small>Time</small><b>8:00 AM – 12:00 PM</b></div>
        <div><small>Location</small><b>Naumburg Bandshell, Central Park</b></div>
      </div>
    </div>
  );
}

/* ============ Golf outing: the swing, the signature, then the green ============ */

const GH = "/work/kevin-carey-legacy-golf-outing/hero";
const SIG = "M88 112 L83 117 L88 204 L88 251 L94 257 L94 263 L83 268 L88 273 L88 298 L85 341 L80 348 M315 17 L321 20 L329 18 L346 18 L358 22 L369 33 L372 46 L368 64 L357 83 L337 108 L314 131 L269 166 L216 199 L154 230 L106 250 L101 250 L94 257 L94 263 L92 265 L85 266 L83 268 L29 276 L83 268 L93 264 L99 270 L112 268 L134 268 L272 254 L347 244 L351 242 L376 242 L383 238 L450 227 L497 215 L542 199 L585 177 L619 154 L643 131 L652 115 L653 99 L649 88 L633 75 L604 65 L588 62 L563 61 L514 67 L463 82 L414 104 L379 127 L349 156 L336 179 L334 190 L335 204 L341 219 L348 229 L352 242 L375 242 L380 252 L393 261 L450 284 L529 319 L586 347 L590 353 L604 353 L610 361 L623 368 L660 394 L684 418 L694 435 L697 453 L694 466 L690 473 L673 490 L654 502 L635 511 L600 524 L572 532 L521 542 L492 542 L472 538 L460 533 L447 524 L439 515 L432 496 L432 482 L440 458 L451 443 L466 429 L534 387 L585 360 L589 353 L605 353 L610 347 L686 312 L745 289 L791 274";
const LINES = [
  { y: 15, h: 100 },  // THE YAI
  { y: 130, h: 110 }, // KEVIN CAREY
  { y: 255, h: 145 }, // LEGACY GOLF
  { y: 420, h: 150 }, // OUTING
];

export function GolfHero() {
  // 1 swing · 2 golfer steps back · 3 signature · 4 wordmark · 5 green band
  const [ref, step] = useTimeline([150, 1750, 2100, 3900, 5000]);
  const id = useId().replace(/:/g, "");
  return (
    <div ref={ref} className={`h-golf s${step}`} role="img" aria-label="Animated: a green silhouette of a golfer swings, then the swing turns into Kevin Carey's handwritten signature, the Kevin Carey Legacy Golf Outing logo fills in, and a green band rises with the headline A Day of Golf. A Legacy of Inclusion. and three photos from the course.">
      <div className="h-golfer">
        <img className="arc" src={`${GH}/arc.png`} alt="" />
        <img className="body" src={`${GH}/torso.png`} alt="" />
        {/* The swing: straight arms from the shoulder, the club hinged at the hands */}
        <svg className="swing" viewBox="0 0 1152 674" aria-hidden="true">
          <g className="sw-arms">
            <line x1="655" y1="232" x2="500" y2="156" stroke="#03431A" strokeWidth="34" strokeLinecap="round" />
            <g className="sw-club">
              <line x1="500" y1="156" x2="212" y2="341" stroke="#03431A" strokeWidth="9" strokeLinecap="round" />
              <path d="M214 330 q-26 6 -30 34 q-2 16 14 16 q20 -2 26 -26 z" fill="#03431A" />
            </g>
            <circle cx="500" cy="156" r="20" fill="#03431A" />
          </g>
        </svg>
        <img className="fin" src={`${GH}/arms.png`} alt="" />
        <img className="fin" src={`${GH}/club.png`} alt="" />
      </div>
      <svg className="h-logo" viewBox="0 0 2000 605" aria-hidden="true">
        <defs>
          <mask id={`sig-${id}`} maskUnits="userSpaceOnUse" x="0" y="0" width="2000" height="605">
            <path className="sig-pen" d={SIG} pathLength={1} fill="none" stroke="#fff" strokeWidth="50" strokeLinecap="round" strokeLinejoin="round" />
          </mask>
          <clipPath id={`sigc-${id}`}><rect x="0" y="0" width="812" height="605" /></clipPath>
          {LINES.map((l, i) => <clipPath key={i} id={`ln${i}-${id}`}><rect x="812" y={l.y} width="1188" height={l.h} /></clipPath>)}
        </defs>
        <g clipPath={`url(#sigc-${id})`}><image href={`${GH}/logo.png`} width="2000" height="605" mask={`url(#sig-${id})`} /></g>
        {LINES.map((_, i) => (
          <g key={i} className="wm" style={{ transitionDelay: `${i * 140}ms` }} clipPath={`url(#ln${i}-${id})`}>
            <image href={`${GH}/logo.png`} width="2000" height="605" />
          </g>
        ))}
      </svg>
      <div className="h-band">
        <i className="h-putt" />
        <div className="h-band-t">
          <b>A Day of Golf.</b>
          <b className="lt">A Legacy of Inclusion.</b>
        </div>
        <div className="h-band-p">
          {["golfer", "green", "carts"].map((p, i) => <img key={p} src={`${GH}/${p}.jpg`} alt="" style={{ transitionDelay: `${300 + i * 150}ms` }} />)}
        </div>
      </div>
    </div>
  );
}

/* ============ Give 2025: the campaign's circle graphic, drawn around Suzy, Connor and Leon ============ */

const GV = "/work/giving-tuesday/hero";
// Each person: the thin gold ring hugs the photo; a small orange ring and a small blue ring sit on it.
const PEOPLE = [
  { k: "suzy", name: "Suzy", o: 215, b: 40 },
  { k: "connor", name: "Connor", o: 300, b: 120 },
  { k: "leon", name: "Leon", o: 225, b: 50 },
];
const pt = (deg: number, r = 46) => ({ x: 50 + r * Math.sin((deg * Math.PI) / 180), y: 50 - r * Math.cos((deg * Math.PI) / 180) });

export function GiveHero() {
  const [ref, step] = useTimeline([150, 900, 2000]);
  return (
    <div ref={ref} className={`h-give s${step}`} role="img" aria-label="Animated: photos of Suzy, Connor and Leon appear in circles; a thin gold ring draws around each one, then a small orange ring and a small blue ring land on it and drift slowly around it, and the line Be the power behind possibility fades in.">
      <div className="h-give-t">
        <span>Be the</span>
        <b>power</b>
        <span>behind possibility</span>
      </div>
      <div className="h-give-row">
        {PEOPLE.map((p, i) => {
          const o = pt(p.o), b = pt(p.b);
          return (
            <div key={p.k} className="h-person" style={{ transitionDelay: `${i * 160}ms` }}>
              <img src={`${GV}/${p.k}.jpg`} alt="" />
              <svg viewBox="0 0 100 100" className="rings" aria-hidden="true">
                <circle className="r1" cx="50" cy="50" r="46" pathLength={1} style={{ transitionDelay: `${i * 180}ms` }} />
                <g className="orb o" style={{ animationDelay: `${i * -3}s` }}>
                  <circle className="r2" cx={o.x} cy={o.y} r="7" pathLength={1} style={{ transitionDelay: `${500 + i * 180}ms` }} />
                </g>
                <g className="orb b" style={{ animationDelay: `${i * -5}s` }}>
                  <circle className="r3" cx={b.x} cy={b.y} r="4.4" pathLength={1} style={{ transitionDelay: `${700 + i * 180}ms` }} />
                </g>
              </svg>
            </div>
          );
        })}
      </div>
    </div>
  );
}

/* ============ PainPal: the five screens, rebuilt and moving ============ */

export function PainPalHero() {
  return <div className="h-pp"><PainPalScreens /></div>;
}
