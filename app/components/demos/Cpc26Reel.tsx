"use client";
/* eslint-disable @next/next/no-img-element */

import { useEffect, useState, type CSSProperties } from "react";
import { reduced } from "../exhibits/kit";
import { Pic, Reel, type ReelScene } from "./CpcReel";
import "./cpc26reel.css";

/* The 2026 Central Park Challenge (40th anniversary) site, as a short reel. Each scene is a snippet rebuilt
   from the live GoFundMe Pro page sources: the sky blue band, circle-cropped photos and the orange, gold and
   sky rings. It plays on its own; hovering pauses it. */

const A = "https://assets.classy.org/38764336/";
const L = "/work/central-park-challenge/";
const d = (n: number) => ({ "--d": n }) as CSSProperties;

/** Counts up to n once, for the 40th. */
function CountTo({ n, delay = 300 }: { n: number; delay?: number }) {
  const [x, setX] = useState(n);
  useEffect(() => {
    if (reduced()) return;
    setX(0);
    let raf = 0; let t0 = 0;
    const tick = (t: number) => {
      if (!t0) t0 = t;
      const k = Math.min(1, Math.max(0, (t - t0 - delay) / 1100));
      setX(Math.round(n * (1 - Math.pow(1 - k, 3))));
      if (k < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [n, delay]);
  return <>{x}</>;
}

/** Circle-cropped photos and rings, the 2026 motif. */
function Collage({ main, small, tone = "sky", third }: { main: [string, string]; small: [string, string]; tone?: "sky" | "navy" | "white"; third?: [string, string] }) {
  return (
    <div className={"c26-col " + tone}>
      <span className="c26-ph small c26-pop" style={d(2)}><Pic src={small[0]} fb={small[1]} /></span>
      <span className="c26-ph main c26-pop" style={d(0)}><Pic src={main[0]} fb={main[1]} /></span>
      {third && <span className="c26-ph third c26-pop" style={d(4)}><Pic src={third[0]} fb={third[1]} /></span>}
      <i className="c26-ring r1" style={d(5)} /><i className="c26-ring r2" style={d(7)} /><i className="c26-ring r3" style={d(6)} />
    </div>
  );
}

/* ---------- 1 · the 40th, on the landing page ---------- */
export function Intro() {
  return (
    <div className="c26-intro">
      <Collage main={[`${A}5f62b2f8-b07b-11f1-ad62-0a58a9feac02.webp`, `${L}hero/crowd.jpg`]} small={[`${A}d7a95fc0-ab1f-11f1-ac50-0a58a9feac02.webp`, `${L}hero/cheer.jpg`]} tone="white" />
      <div className="c26-card c26-up" style={d(3)}>
        <div className="c26-meta">
          <div><span>Date</span>Saturday, May 30, 2026</div>
          <div><span>Time</span>8 AM – 12 PM</div>
          <div><span>Location</span>Naumburg Bandshell, Central Park</div>
        </div>
        <h4>Celebrating <CountTo n={40} /> Years<br />of Impact</h4>
        <p className="st">YAI&apos;s Central Park Challenge is one of New York&apos;s largest celebrations of people with intellectual and developmental disabilities (I/DD).</p>
        <p>Each year, the event raises crucial funds to help people with I/DD live, love, work, and learn in their communities.</p>
      </div>
    </div>
  );
}

/* ---------- 2 · a nav built around how people get involved ---------- */
function Nav() {
  const ways = ["Fundraise", "Volunteer", "Sponsorships", "Regional Events", "Spread the Word"];
  return (
    <div className="c26-navscene">
      <div className="c26-nav">
        <span className="c26-donate">Donate</span>
        <span className="c26-link">Event Info</span>
        <span className="c26-link ws">Ways to Support <em>▾</em></span>
        <div className="c26-menu">{ways.map((t, i) => <span key={t} style={{ "--n": i } as CSSProperties}>{t}</span>)}</div>
      </div>
      <div className="c26-ghost" aria-hidden="true"><i className="a" /><i className="b" /><i className="c" /><i className="e" /></div>
      <svg className="c26-cursor" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 2 L4 19 L8.6 14.8 L11.6 21.6 L14.6 20.3 L11.6 13.6 L18 13.6 Z" fill="#111" stroke="#fff" strokeWidth="1.4" strokeLinejoin="round" /></svg>
      <span className="c26-tag t1">Seven equal links became three choices</span>
      <span className="c26-tag t2">Every way to support, in one menu</span>
    </div>
  );
}

/* ---------- 3 · activities you can scan ---------- */
function Activities() {
  const acts: [string, string][] = [
    ["Inclusive Junior Races", "Relay fun designed so children of all abilities can shine."],
    ["Switch Adapted Carnival Games", "New carnival games designed for people of all abilities."],
    ["Adaptive Clothing Closet", "Clothing and shoes designed to increase independence."],
    ["Adaptive Art & Music Tent", "Song, dance, creativity and community."],
    ["Assistive Technology Showcase", "Tools that help people connect, communicate and thrive."],
  ];
  return (
    <div className="c26-split">
      <div>
        <h4 className="c26-up" style={d(0)}>Activities for All Abilities</h4>
        <ul className="c26-acts">{acts.map(([h, p], i) => <li key={h} className="c26-row" style={d(2 + i)}><b>{h}</b><span>{p}</span></li>)}</ul>
      </div>
      <Collage main={[`${A}d36949c6-accc-11f1-bb82-0a58a9feac02.webp`, `${L}gallery/runners.jpg`]} small={[`${A}c3b7ddf0-b094-11f1-87ed-0a58a9feac02.webp`, `${L}gallery/face-paint.jpg`]} />
      <span className="c26-tag t3" style={d(9)}>A list you can scan, not a wall of text</span>
    </div>
  );
}

/* ---------- 4 · forty, in gifts ---------- */
function Forty() {
  const tiers: [string, string, string][] = [
    ["$40", "A step toward independent living", "An Echo Dot in a YAI residence, to help manage daily routines."],
    ["$400", "The gift of greater accessibility", "A 3D printer therapists use to make custom adaptive devices."],
    ["$4,000", "Adaptive and sensory equipment", "An adaptive tricycle, an E-Pacer, or a sensory room."],
  ];
  return (
    <div className="c26-split rev">
      <Collage main={[`${A}80a782a0-aad0-11f1-8ec5-0ee3e801b587.webp`, `${L}gallery/crowd.jpg`]} small={[`${A}64f87a5a-aad0-11f1-9ee4-0affece53793.webp`, `${L}gallery/walker.jpg`]} />
      <div>
        <h4 className="c26-up" style={d(0)}>See how your generosity makes a <span>real difference</span>.</h4>
        <ul className="c26-tiers">{tiers.map(([a, h, p], i) => <li key={a} className="c26-row" style={{ ...d(3 + i * 2), "--c": ["#f26322", "#f8971d", "#00a1d0"][i] } as CSSProperties}><strong>{a}</strong><div><b>{h}</b><span>{p}</span></div></li>)}</ul>
      </div>
      <span className="c26-tag t4" style={d(10)}>The 40th, in gifts of $40, $400 and $4,000</span>
    </div>
  );
}

/* ---------- 5 · regional events ---------- */
function Regional() {
  return (
    <div className="c26-split">
      <div>
        <h4 className="c26-up" style={d(0)}>Regional Events</h4>
        <p className="c26-copy c26-up" style={d(1)}>In celebration of our 40th year, we&apos;re partnering with events across NY, so you can catch a game or a show while supporting our cause.</p>
        <p className="c26-hl c26-up" style={d(2)}>Every ticket purchase raises funds for people with I/DD to live, love, work, and learn in their communities.</p>
      </div>
      <Collage main={[`${A}d54cf60a-abc5-11f1-9d1b-0affece53793.webp`, `${L}platform/info-friends.jpg`]} small={[`${A}d6732f04-abc5-11f1-859c-0a58a9feac02.webp`, `${L}platform/info-runner.jpg`]} third={[`${A}d7d4c8ee-abc5-11f1-96a9-0affece53793.webp`, `${L}hero/family.jpg`]} />
      <span className="c26-tag t5" style={d(8)}>New for the 40th, and finally in the nav</span>
    </div>
  );
}

/* ---------- 6 · the first presenting sponsor ---------- */
function Waymo() {
  return (
    <div className="c26-split rev navy">
      <Collage main={[`${A}1007aee0-aa6b-11f1-9eb3-0affece53793.webp`, `${L}reel/waymo-main.jpg`]} small={[`${A}12cd91a8-aa6b-11f1-924c-0ee3e801b587.webp`, `${L}reel/waymo-crowd.jpg`]} tone="navy" />
      <div>
        <h4 className="c26-up" style={d(0)}>Innovation Meets Inclusion</h4>
        <p className="c26-copy c26-up" style={d(2)}>In 2024, YAI began a partnership with Waymo to promote inclusive mobility for the I/DD community.</p>
        <p className="c26-copy c26-up" style={d(3)}>This year, Waymo is stepping up as the official Presenting Sponsor of the YAI Central Park Challenge, bringing its autonomous vehicles directly to Central Park.</p>
      </div>
      <span className="c26-tag t6" style={d(7)}>The event’s first-ever presenting sponsor</span>
    </div>
  );
}

export const SCENES: ReelScene[] = [
  { id: "intro", url: "2026-yai-central-park-challenge/e725682", title: "A hero that leads with the 40th", line: "The ring photo collage and one card with the date, time, place and why the day matters.", Body: Intro },
  { id: "nav", url: "2026-yai-central-park-challenge/e725682", title: "A nav built around how people get involved", line: "Donate one tap away, Event Info for “what is this?”, and Ways to Support for everything else.", Body: Nav },
  { id: "acts", url: "cpc-26-event-info/e733652", title: "Activities you can scan", line: "The accessible activities, short and framed in the same ring collage used across the site.", Body: Activities },
  { id: "forty", url: "cpc-26-fundraise/e733862", title: "Forty years, in gifts", line: "The Fundraise page turns the anniversary into gift levels of $40, $400 and $4,000.", Body: Forty },
  { id: "regional", url: "central-park-challenge-regional-events/e782512", title: "Regional events for the 40th", line: "Games and shows across New York, with every ticket counting toward the Challenge.", Body: Regional },
  { id: "waymo", url: "cpc-26-sponsor/e733945", title: "The first presenting sponsor", line: "Waymo’s story on the Sponsorships page, in the same navy, rings and circle crops.", Body: Waymo },
];

export default function Cpc26Reel() {
  return <Reel scenes={SCENES} theme="c26" dur={3800} />;
}

/** The opening of the case study: the 40th anniversary intro, as a still-moving cover. */
export function Cpc26Cover() {
  return (
    <div className="cr c26 c26-cover">
      <div className="cr-stage" role="img" aria-label="The 2026 Central Park Challenge landing page intro: circle-cropped event photos and rings beside a card that reads Celebrating 40 Years of Impact, with the date, time and location.">
        <div className="cr-scene"><Intro /></div>
      </div>
    </div>
  );
}
