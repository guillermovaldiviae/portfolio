"use client";
/* eslint-disable @next/next/no-img-element */

import { useEffect, useRef, useState, type CSSProperties } from "react";
import { Pic, Reel, type ReelScene } from "./CpcReel";
import "./golfreel.css";

/* A short reel of the Kevin Carey Legacy Golf Outing microsites. Each scene is a snippet rebuilt from the
   live GoFundMe Pro page sources (same copy, colors and shapes). It plays on its own; hovering pauses it. */

const A = "https://assets.classy.org/38764336/";
const L = "/work/kevin-carey-legacy-golf-outing/";
const d = (n: number) => ({ "--d": n }) as CSSProperties;

/** A sponsor logo; if it can't load, the sponsor's name stands in. */
function Logo({ src, name }: { src: string; name: string }) {
  const [bad, setBad] = useState(false);
  const ref = useRef<HTMLImageElement>(null);
  useEffect(() => { const i = ref.current; if (i && i.complete && i.naturalWidth === 0) setBad(true); }, []);
  return bad ? <span className="gr-lname">{name}</span> : <img ref={ref} src={src} alt="" onError={() => setBad(true)} />;
}

/* ---------- 1 · the landing hero ---------- */
function Hero() {
  return (
    <div className="gr-hero">
      <div className="gr-banner gr-open">
        <Pic src={`${A}af712fce-a7d2-11f1-80a3-0a58a9feac02.webp`} fb={`${L}hero/green.jpg`} />
        <div className="gr-copy">
          <b className="gr-up" style={d(4)}>A Day of Golf.</b>
          <b className="gr-up" style={d(5)}><em>A Legacy of Inclusion.</em></b>
          <p className="gr-up" style={d(7)}>The YAI Kevin Carey Legacy Golf Outing brings together supporters, partners, and friends for a day of golf, connection, and purpose.</p>
        </div>
      </div>
      <div className="gr-strip">
        <dl className="gr-meta gr-rise" style={d(9)}>
          <div><dt>Date</dt><dd>Monday, May 3, 2027</dd></div>
          <div><dt>Time</dt><dd>9:00 AM – 7:00 PM</dd></div>
          <div><dt>Location</dt><dd>North Shore Country Club</dd></div>
        </dl>
        <Pic src={`${A}2064d45c-a7d2-11f1-a41a-0ee7887077e1.webp`} fb={`${L}hero/golfer.jpg`} className="gr-snap" style={{ ...d(11), "--r": "-6deg" } as CSSProperties} />
        <Pic src={`${A}126913e6-a81c-11f1-9d61-0a58a9feac02.webp`} fb={`${L}hero/carts.jpg`} className="gr-snap" style={{ ...d(13), "--r": "5deg" } as CSSProperties} />
      </div>
    </div>
  );
}

/* ---------- 2 · tickets ---------- */
function Tickets() {
  const cards = [
    { t: "Foursome", p: "$3,750", x: "Bring your team, clients, or colleagues for a memorable day of golf, networking, and impact.", s: `${A}108a4eba-ba1d-11f1-8285-0effedfe8ce3.webp`, f: `${L}hero/card-foursome.jpg` },
    { t: "Single Golfer", p: "$950", x: "Join fellow supporters and get paired with other golfers for a day of connection and philanthropy.", s: `${A}0ba37480-ba1d-11f1-bfbc-0a58a9feac02.webp`, f: `${L}hero/card-single.jpg` },
    { t: "DSP Awards Dinner", p: "$100", x: "Celebrate Direct Support Professionals whose dedication empowers people with I/DD every day.", s: `${A}ef2eb840-a7d5-11f1-a8ec-0a58a9feac02.webp`, f: `${L}hero/card-dsp.jpg` },
  ];
  return (
    <div className="gr-tix">
      <h4 className="gr-up" style={d(0)}>Drive, Chip, Putt, and See Beyond Disability</h4>
      <div className="gr-cards">
        {cards.map((c, i) => (
          <div key={c.t} className="gr-card gr-deal" style={d(1 + i * 2)}>
            <Pic src={c.s} fb={c.f} />
            <div><b>{c.t}</b><strong>{c.p}</strong><p>{c.x}</p></div>
          </div>
        ))}
      </div>
      <div className="gr-btns gr-up" style={d(8)}><span className="gr-pill">Get Tickets</span><span className="gr-pill alt">Donate</span></div>
      <span className="gr-tag" style={d(10)}>Golf and the dinner, side by side</span>
    </div>
  );
}

/* ---------- 3 · one nav for three microsites ---------- */
function Nav() {
  return (
    <div className="gr-navscene">
      <div className="gr-head"><img src={`${L}hero/logo.png`} alt="" /><span>⇪ SHARE</span></div>
      <div className="gr-nav">
        {["Golf Outing", "DSP Awards Dinner", "Sponsorships"].map((t, i) => <span key={t} style={{ "--n": i } as CSSProperties}>{t}</span>)}
      </div>
      <div className="gr-bands" aria-hidden="true">
        <i className="w" /><i className="g" /><i className="w" /><i className="g" />
      </div>
      <svg className="gr-cursor" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 2 L4 19 L8.6 14.8 L11.6 21.6 L14.6 20.3 L11.6 13.6 L18 13.6 Z" fill="#111" stroke="#fff" strokeWidth="1.4" strokeLinejoin="round" /></svg>
      <div className="gr-phone">
        <div className="gr-phead"><img src={`${L}hero/logo.png`} alt="" /></div>
        <div className="gr-pnav"><span>Get Involved ▴</span></div>
        <div className="gr-pmenu">{["Play Golf", "DSP Awards Dinner", "Sponsor"].map((t, i) => <span key={t} style={{ "--n": i } as CSSProperties}>{t}</span>)}</div>
      </div>
      <span className="gr-tag a">Three links, three audiences</span>
      <span className="gr-tag b">On a phone: one Get Involved menu</span>
    </div>
  );
}

/* ---------- 4 · the schedule ---------- */
function Schedule() {
  const rows: [string, string][] = [["9:00 AM", "Registration & Brunch"], ["10:00 AM", "Bourbon & Cigar Lounge Opens"], ["11:30 AM", "Shotgun Start"], ["12:00 PM", "On Course Activities & Barbecue Lunch"], ["5:00 PM", "Cocktail Hour & DSP Awards Dinner"], ["6:00 PM", "Speaking Program"], ["7:00 PM", "Golf Outing Concludes"]];
  return (
    <div className="gr-sched">
      <div className="gr-shead gr-rule" style={d(0)}><h4>Schedule</h4><p>Monday, May 3, 2027<br />North Shore Country Club, Glen Head, NY</p></div>
      <ul>
        {rows.map(([t, w], i) => <li key={t} style={d(1 + i)}><b>{t}</b><i />{w}</li>)}
        <li className="gr-ball" aria-hidden="true" />
      </ul>
    </div>
  );
}

/* ---------- 5 · the dinner's own page ---------- */
function Dinner() {
  return (
    <div className="gr-dinner">
      <div className="gr-dhero gr-open">
        <Pic src={`${A}5e614358-baa1-11f1-8ee9-0affca7968a5.webp`} fb={`${L}site/dsp-banner.jpg`} />
        <b className="gr-up" style={d(4)}>DSP Champion Awards Dinner</b>
      </div>
      <p className="gr-intro gr-rule" style={d(5)}>Join us as we honor the people whose dedication make inclusion, independence, and opportunity possible every day.</p>
      <div className="gr-dcard gr-deal" style={d(7)}>
        <Pic src={`${A}ef2eb840-a7d5-11f1-a8ec-0a58a9feac02.webp`} fb={`${L}hero/card-dsp.jpg`} />
        <div><b>DSP Champion Awards Dinner</b><strong>$100</strong><p>Dinner, drinks, live music, and a celebration program recognizing this year&apos;s DSP Champions.</p><span className="gr-pill white">Purchase Tickets</span></div>
      </div>
    </div>
  );
}

/* ---------- 6 · sponsors ---------- */
const LOGOS: [string, string][] = [
  ["D&J Transportation", `${A}710394c6-b06e-11f1-bbef-0a58a9feac02.jpg`],
  ["Marsh", `${A}8ca18f04-a622-11f1-95d7-0affd32968f5.png`],
  ["PharMerica", "https://pharmerica.com/wp-content/uploads/2020/10/PharMerica-logo_no-tag@2x-e1769723489534.png"],
  ["eVero", "https://www.evero.com/wp-content/uploads/2024/07/eVero-Gray_Large_withpadding-e1721231745643.png"],
  ["Insight", `${A}ec2bb75e-b06a-11f1-a8f2-0a58a9feac02.png`],
  ["Klear View", "https://www.klearview.com/images/logo.png"],
  ["Enterprise Fleet", "https://www.efleets.com/content/dam/efleets/EFM-logo.svg"],
  ["All American PC", `${A}f8dc9a0a-8f58-11f1-b4b3-0a58a9feac02.webp`],
  ["Amazon Business", "https://static-assets.business.amazon.com/assets/global/images/ab-logos/Amazon_Business_Logo_Horizontal_RGB_Squid_InkSmile_Orange.png"],
];
function Sponsors() {
  return (
    <div className="gr-spons">
      <div className="gr-dj">
        <div className="gr-rule" style={d(1)}><small>Presenting Sponsor</small><h4>Beyond the Course</h4><p>For more than 30 years, D&amp;J Transportation has helped people with I/DD access their communities through safe, reliable transportation.</p></div>
        <Pic src={`${L}site/dj.jpg`} fb={`${L}site/dj.jpg`} className="gr-photo" style={d(2)} />
      </div>
      <div className="gr-wall">
        <h5 className="gr-up" style={d(5)}>2026 Kevin Carey Legacy Golf Outing Sponsors</h5>
        <div className="gr-marquee gr-up" style={d(6)}>
          <div className="gr-track">
            {[0, 1].map((k) => <div key={k} className="gr-set">{LOGOS.map(([n, s]) => <span key={n} className="gr-logo"><Logo src={s} name={n} /></span>)}</div>)}
          </div>
        </div>
      </div>
    </div>
  );
}

/** The phone menu on its own, over a blurred photo (landing page preview only). */
export function NavPhone() {
  return (
    <div className="navph">
      <Pic src={`${A}af712fce-a7d2-11f1-80a3-0a58a9feac02.webp`} fb={`${L}hero/green.jpg`} className="navph-bg" />
      <div className="gr-phone">
        <div className="gr-phead"><img src={`${L}hero/logo.png`} alt="" /></div>
        <div className="gr-pnav"><span>Get Involved ▾</span></div>
        <div className="navph-page">
          <Pic src={`${A}af712fce-a7d2-11f1-80a3-0a58a9feac02.webp`} fb={`${L}hero/green.jpg`} />
          <div className="navph-title"><b>A Day of Golf. A Legacy of Inclusion.</b></div>
          <Pic src={`${A}2064d45c-a7d2-11f1-a41a-0ee7887077e1.webp`} fb={`${L}hero/golfer.jpg`} />
        </div>
        <div className="gr-pmenu">{["Play Golf", "DSP Awards Dinner", "Sponsor"].map((t, i) => <span key={t} style={{ "--n": i } as CSSProperties}>{t}</span>)}</div>
        <i className="navph-tap" />
      </div>
    </div>
  );
}

export const SCENES: ReelScene[] = [
  { id: "hero", url: "2026-yai-golf-outing/e753946", title: "A legacy, not a memorial", line: "Bright photography behind a dark green gradient, one confident headline, and the date, time and place up front.", Body: Hero },
  { id: "tickets", url: "2026-yai-golf-outing/e753946", title: "Three equal tickets", line: "A price on every card, with the DSP Awards Dinner in the same row as the golf.", Body: Tickets },
  { id: "nav", url: "kclgo26-event-info/e849121", title: "Four microsites, one nav", line: "A custom nav joins the GoFundMe Pro pages: one link per audience, folded into Get Involved on a phone.", Body: Nav },
  { id: "schedule", url: "kclgo26-event-info/e849121", title: "The day, at a glance", line: "The full schedule on a dark green band, the light green kept to rules and edges.", Body: Schedule },
  { id: "dinner", url: "2026-dsp-champion-awards-dinner/e827147", title: "The dinner gets its own page", line: "The DSP Champion Awards Dinner, designed while the event itself was taking shape.", Body: Dinner },
  { id: "sponsors", url: "kclgo26-sponsorships/e849122", title: "Partners with real visibility", line: "The presenting sponsor’s story, and a sponsor wall that scrolls (with a pause button on the live site).", Body: Sponsors },
];

export default function GolfReel() {
  return <Reel scenes={SCENES} theme="gr" />;
}
