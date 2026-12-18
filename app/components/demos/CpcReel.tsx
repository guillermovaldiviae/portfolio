"use client";
/* eslint-disable @next/next/no-img-element */

import { useCallback, useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { reduced } from "../exhibits/kit";
import "./cpcreel.css";

/* A short reel of the 2027 Central Park Challenge site's key features. Each scene is a snippet rebuilt
   from the live GoFundMe Pro page sources (same copy, colors and shapes), not a screenshot.
   It plays on its own; the Pause button stops it. */

const A = "https://assets.classy.org/38764336/";
const L = "/work/central-park-challenge/";

/** The live image, with a local copy if the live one can't load. */
export function Pic({ src, fb, className, style }: { src: string; fb: string; className?: string; style?: CSSProperties }) {
  const [s, setS] = useState(src);
  const ref = useRef<HTMLImageElement>(null);
  const fail = useCallback(() => setS((c) => (c === fb ? c : fb)), [fb]);
  useEffect(() => { const i = ref.current; if (i && i.complete && i.naturalWidth === 0) fail(); }, [fail]);
  return <img ref={ref} src={s} alt="" className={className} style={style} onError={fail} />;
}
const Bar = ({ d = 0 }: { d?: number }) => <span className="cr-bar" style={{ "--d": d } as CSSProperties} aria-hidden="true"><i /><i /><i /></span>;
const d = (n: number) => ({ "--d": n }) as CSSProperties;

/* ---------- 1 · the landing hero ---------- */
function Hero() {
  const tiles: [string, string, string][] = [
    ["crowd", `${A}f96709a2-f2b7-11f1-9efe-0a58a9feac02.webp`, `${L}hero/crowd.jpg`],
    ["spot", `${A}f6fb1168-f2b7-11f1-935d-0a58a9feac02.webp`, `${L}hero/bubbles.jpg`],
    ["new", `${A}b224dc06-e1f3-11f1-bd72-0a58a9feac02.webp`, `${L}hero/walk.jpg`],
    ["family", `${A}f1b1a910-f2b7-11f1-bcc9-0a58a9feac02.webp`, `${L}hero/family.jpg`],
    ["cheer", `${A}25e349c0-f2cf-11f1-a6fc-0effcb6c3d79.webp`, `${L}hero/cheer.jpg`],
  ];
  return (
    <div className="cr-hero">
      <div className="cr-mosaic">
        {tiles.map(([k, s, f], i) => <Pic key={k} src={s} fb={f} className={`t-${k} cr-pop`} style={d(i)} />)}
        <div className="cr-title cr-up" style={d(5)}><Bar d={7} /><b>2027 YAI Central Park Challenge</b></div>
      </div>
      <div className="cr-tags cr-up" style={d(8)}><span className="gold">Free to join</span><span>A fundraiser for YAI</span></div>
      <ul className="cr-strip cr-up" style={d(9)}>
        <li><small>Date</small>Saturday, May 22, 2027</li>
        <li><small>Time</small>8:00 AM – 12:00 PM</li>
        <li><small>Location</small>Naumburg Bandshell, Central Park</li>
      </ul>
    </div>
  );
}

/* ---------- 2 · choose your path ---------- */
function Paths() {
  const cards = [
    { k: "Supported by YAI? Start here", h: "People We Support", p: "If you receive services from YAI, this registration was made just for you.", b: "Sign Me Up", s: `${A}1d39004e-e1f4-11f1-9907-0affd08e7dc7.webp`, f: `${L}reel/path-supported.jpg` },
    { h: "Volunteer", p: "Help make the day happen, from greeting guests to supporting activities.", b: "Sign Up to Volunteer", s: `${A}bd38cb3e-e1f3-11f1-954a-0affd08e7dc7.webp`, f: `${L}reel/path-volunteer.jpg` },
    { h: "Junior Races", p: "Registering a child for the Junior Races? Use our dedicated portal.", b: "Register a Junior Racer", s: `${A}d030de9a-f2cc-11f1-9a59-0affc984c6bf.webp`, f: `${L}reel/path-junior.jpg` },
  ];
  return (
    <div className="cr-paths">
      <div className="cr-up" style={d(0)}><Bar d={1} /><h4>Choose your path</h4><p>There&apos;s a place for everyone at the Central Park Challenge. Choose the registration that fits you best.</p></div>
      <div className="cr-cards">
        {cards.map((c, i) => (
          <div key={c.h} className="cr-card cr-up" style={d(2 + i)}>
            <Pic src={c.s} fb={c.f} />
            <div>
              {c.k && <small>{c.k}</small>}
              <b>{c.h}</b>
              <p>{c.p}</p>
              <span className="cr-pill" style={{ "--n": i } as CSSProperties}>{c.b}</span>
            </div>
          </div>
        ))}
      </div>
      <div className="cr-note cr-up" style={d(6)}><i>↓</i><p>Walking or fundraising? Use the <b>Walk or Fundraise</b> button below. Raise or donate <b>$20 or more</b> for an official CPC t-shirt.</p></div>
    </div>
  );
}

/* ---------- 3 · one nav for seven pages ---------- */
function Nav() {
  const gi = ["Fundraise", "Volunteer", "Sponsorships", "Share CPC"];
  const ex = ["Event Day", ...gi];
  return (
    <div className="cr-navscene">
      <div className="cr-nav">
        <span className="cr-donate">Donate</span>
        <span className="cr-link">Event Day</span>
        <span className="cr-link gi">Get Involved <em>▾</em></span>
        <div className="cr-menu">{gi.map((t, i) => <span key={t} style={{ "--n": i } as CSSProperties}>{t}</span>)}</div>
      </div>
      <div className="cr-ghost" aria-hidden="true">
        <i className="g1" /><i className="g2" /><i className="g3" /><i className="g4" /><i className="g5" />
      </div>
      <svg className="cr-cursor" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 2 L4 19 L8.6 14.8 L11.6 21.6 L14.6 20.3 L11.6 13.6 L18 13.6 Z" fill="#111" stroke="#fff" strokeWidth="1.4" strokeLinejoin="round" /></svg>
      <div className="cr-phone">
        <div className="cr-phone-nav"><span className="cr-donate sm">Donate</span><span className="cr-link cr-ex">Explore <em>▴</em></span></div>
        <div className="cr-phone-menu">{ex.map((t, i) => <span key={t} style={{ "--n": i } as CSSProperties}>{t}</span>)}</div>
      </div>
      <span className="cr-tag a">Desktop: Event Day + Get Involved</span>
      <span className="cr-tag b">Phone: everything in Explore</span>
    </div>
  );
}

/* ---------- the phone menu on its own, over a blurred photo (landing page preview only) ---------- */
export function NavPhone() {
  return (
    <div className="navph">
      <Pic src={`${A}f96709a2-f2b7-11f1-9efe-0a58a9feac02.webp`} fb={`${L}hero/crowd.jpg`} className="navph-bg" />
      <div className="cr-phone">
        <div className="cr-phone-nav"><span className="cr-donate sm">Donate</span><span className="cr-link cr-ex">Explore <em>▾</em></span></div>
        <div className="navph-page">
          <Pic src={`${A}f96709a2-f2b7-11f1-9efe-0a58a9feac02.webp`} fb={`${L}hero/crowd.jpg`} />
          <div className="navph-title"><b>2027 YAI Central Park Challenge</b></div>
          <Pic src={`${A}25e349c0-f2cf-11f1-a6fc-0effcb6c3d79.webp`} fb={`${L}hero/cheer.jpg`} />
        </div>
        <div className="cr-phone-menu">{["Event Day", "Fundraise", "Volunteer", "Sponsorships", "Share CPC"].map((t, i) => <span key={t} style={{ "--n": i } as CSSProperties}>{t}</span>)}</div>
        <i className="navph-tap" />
      </div>
    </div>
  );
}

/* ---------- 4 · event day ---------- */
function EventDay() {
  const rows: [string, string][] = [["08:00 AM", "Registration Opens"], ["08:30 AM", "Event Commences"], ["09:30 AM", "Junior Races"], ["10:00 AM", "Kickoff & Awards Ceremony"], ["10:30 AM", "3K Walk"], ["11:00 AM", "Finish Line Celebration"], ["12:00 PM", "Event Concludes"]];
  const acts = ["Inclusive Junior Races", "Switch Adapted Carnival Games", "Adaptive Clothing Closet", "Adaptive Art & Music Tent", "Assistive Technology Showcase"];
  return (
    <div className="cr-event">
      <div className="cr-sched">
        <div className="cr-up" style={d(0)}><Bar d={1} /><h4>Schedule</h4><p>Saturday, May 22, 2027 · Naumburg Bandshell</p></div>
        <ul>{rows.map(([t, w], i) => <li key={t} className="cr-row" style={d(2 + i)}><b>{t}</b><i />{w}</li>)}</ul>
      </div>
      <div className="cr-acts">
        <div className="cr-actphotos">
          <Pic src={`${A}24cd7d4e-e1f4-11f1-aa10-0affd08e7dc7.webp`} fb={`${L}reel/act-a.jpg`} className="cr-pop" style={d(3)} />
          <Pic src={`${A}1e9da35e-e1f4-11f1-9232-0affd08e7dc7.webp`} fb={`${L}reel/act-b.jpg`} className="cr-pop" style={d(4)} />
        </div>
        <h4 className="cr-up" style={d(5)}>Activities for All Abilities</h4>
        <ul>{acts.map((a, i) => <li key={a} className="cr-row" style={{ ...d(6 + i), "--c": ["#f26322", "#f8971d", "#00a1d0"][i % 3] } as CSSProperties}>{a}</li>)}</ul>
      </div>
    </div>
  );
}

/* ---------- 5 · the presenting sponsor ---------- */
function Waymo() {
  return (
    <div className="cr-waymo">
      <div className="cr-wphotos">
        <Pic src={`${A}07e09d10-e1f4-11f1-b690-0effca21037d.webp`} fb={`${L}reel/waymo-main.jpg`} className="main cr-pop" style={d(0)} />
        <Pic src={`${A}12cd91a8-aa6b-11f1-924c-0ee3e801b587.webp`} fb={`${L}reel/waymo-crowd.jpg`} className="sec cr-pop" style={d(3)} />
      </div>
      <div>
        <div className="cr-up" style={d(1)}><Bar d={2} /><small>Presenting Sponsor</small><h4>Innovation Meets Inclusion</h4></div>
        <div className="cr-wcard cr-up" style={{ ...d(4), "--c": "#f26322" } as CSSProperties}><b>Where it started</b><p>In 2024, YAI began a partnership with Waymo to promote inclusive mobility for the I/DD community.</p></div>
        <div className="cr-wcard cr-up" style={{ ...d(6), "--c": "#00a1d0" } as CSSProperties}><b>Where it&apos;s going</b><p>This year, Waymo is the official Presenting Sponsor, bringing its autonomous vehicles directly to Central Park.</p></div>
      </div>
    </div>
  );
}

/* ---------- 6 · FAQ reviewed by compliance and legal ---------- */
function Faq() {
  const qs: [string, string | null][] = [
    ["Is registration free, and can I join more than one activity?", null],
    ["Is the event ADA-accessible?", "Yes, all YAI events meet ADA requirements. For specific accommodations, contact the CPC team."],
    ["Will the event happen if it rains?", null],
    ["Central Park Challenge waiver", "In consideration of my acceptance to participate in the YAI Central Park Challenge, I assume any and all risks which might be associated with this event…"],
    ["T-shirt information", null],
  ];
  return (
    <div className="cr-faq">
      <div className="cr-up" style={d(0)}><Bar d={1} /><h4>Frequently Asked Questions</h4></div>
      <div className="cr-qs">
        {qs.map(([q, a], i) => (
          <div key={q} className={"cr-q cr-up" + (a ? (i === 1 ? " open1" : " open2") : "")} style={d(2 + i)}>
            <div className="cr-qh"><span>{q}</span><em>+</em></div>
            {a && <p>{a}</p>}
          </div>
        ))}
      </div>
      <span className="cr-tag c">Reviewed with compliance and legal</span>
    </div>
  );
}

export const SCENES: ReelScene[] = [
  { id: "hero", url: "cpc-27/e867781", title: "A landing page that looks like the day", line: "A mosaic of real event photos, then the essentials: free to join, date, time and place.", Body: Hero },
  { id: "paths", url: "cpc-27/e867781", title: "Choose your path", line: "Right after the intro: one card per kind of guest, and a pointer to the Walk or Fundraise button.", Body: Paths },
  { id: "nav", url: "cpc-27-event-day/e867782", title: "Seven pages, one navigation", line: "Event Day and Get Involved on desktop; on a phone, everything folds into Explore, next to Donate.", Body: Nav },
  { id: "event", url: "cpc-27-event-day/e867782", title: "Event Day at a glance", line: "The schedule and activities for all abilities, in short labels instead of paragraphs.", Body: EventDay },
  { id: "waymo", url: "cpc-27-sponsor/e867785", title: "A sponsor page about the partner", line: "Waymo’s story as presenting sponsor, because recognition is what sponsors pay for.", Body: Waymo },
  { id: "faq", url: "cpc-27-event-day/e867782", title: "Answers checked by compliance and legal", line: "The ADA statement and the event waiver, written and reviewed with YAI’s in-house teams.", Body: Faq },
];
const DUR = 5600;

export type ReelScene = { id: string; url: string; title: string; line: string; Body: () => ReactNode; dur?: number };

/** The frame, captions and progress dots shared by the case study reels. */
export function Reel({ scenes, dur: base = DUR, theme = "" }: { scenes: ReelScene[]; dur?: number; theme?: string }) {
  const [i, setI] = useState(0);
  const dur = scenes[i].dur ?? base; // a scene can ask for more or less time
  const [on, setOn] = useState(false);
  const [still, setStill] = useState(false);
  const [paused, setPaused] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const left = useRef(dur);
  const lastI = useRef(0);
  useEffect(() => {
    setStill(reduced());
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setOn(e.isIntersecting), { threshold: 0.35 });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  const playing = on && !paused && !still;
  useEffect(() => {
    // the timer resumes where it stopped, so a pause doesn't restart the scene's clock
    if (lastI.current !== i) { lastI.current = i; left.current = dur; }
    if (!playing) return;
    const start = Date.now();
    const t = setTimeout(() => setI((n) => (n + 1) % scenes.length), left.current);
    return () => { clearTimeout(t); left.current = Math.max(0, left.current - (Date.now() - start)); };
  }, [playing, i, dur, scenes.length]);
  const pick = (k: number) => { left.current = scenes[k].dur ?? base; lastI.current = k; setI(k); setPaused(false); };
  const S = scenes[i];
  return (
    <div className={"cr" + (theme ? " " + theme : "") + (still ? " still" : "") + (paused ? " paused" : "")} ref={ref}>
      <div className="cr-frame">
        <div className="cr-chrome" aria-hidden="true"><i /><i /><i /><span key={S.url}>give.yai.org/{S.url.startsWith("campaign/") ? "" : "event/"}{S.url}</span></div>
        <div className="cr-stage" role="img" aria-label={`Scene ${i + 1} of ${scenes.length}: ${S.title}. ${S.line}`}>
          {on && <div key={i} className="cr-scene"><S.Body /></div>}
          {!still && (
            <button type="button" className="cr-pause" aria-pressed={paused} onClick={() => setPaused((v) => !v)}>
              {paused ? "▶ Play" : "❚❚ Pause"}
            </button>
          )}
        </div>
      </div>
      <div className="cr-foot">
        <div className="cr-cap" aria-live="polite"><b>{S.title}</b><span>{S.line}</span></div>
        <div className="cr-dots" role="group" aria-label="Scenes">
          {scenes.map((s, k) => (
            <button key={s.id} type="button" aria-label={s.title} aria-pressed={k === i} onClick={() => pick(k)}>
              {k === i && on && !still && <i key={`${i}-run`} style={{ animationDuration: `${dur}ms`, animationPlayState: playing ? "running" : "paused" }} />}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function CpcReel() {
  return <Reel scenes={SCENES} />;
}
