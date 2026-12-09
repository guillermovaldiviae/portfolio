"use client";
/* eslint-disable @next/next/no-img-element */

import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { reduced } from "../exhibits/kit";
import { CNM_CSS } from "./CpcNavMotion";
import "./motion2027.css";

/* One window, one continuous animation: a cursor picks pages from the real 2027 nav,
   then the window narrows to a phone and the mobile menu takes over. */

type Page = { label: string; desktop: string; mobile: string; cd: number; cm: number }; // cd/cm: % of width to hide (the screenshot's own header)
type Step = { ms: number; mode?: "d" | "m"; page?: string; open?: string | null; cur?: string | null; tap?: boolean; say?: string };

function useTour(steps: Step[]) {
  const [i, setI] = useState(0);
  const [on, setOn] = useState(false);
  const [held, setHeld] = useState(false);
  const [still, setStill] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  useEffect(() => {
    setStill(reduced());
    const el = root.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setOn(e.isIntersecting), { threshold: 0.35 });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  useEffect(() => {
    if (!on || held || still) return;
    const t = setTimeout(() => setI((n) => (n + 1 >= steps.length ? 1 : n + 1)), steps[i].ms);
    return () => clearTimeout(t);
  }, [i, on, held, still, steps]);
  // Fold the steps up to i into the current state
  const st = { mode: "d" as "d" | "m", page: "", open: null as string | null, cur: null as string | null, say: "" };
  for (let k = 0; k <= i; k++) {
    const s = steps[k];
    if (s.mode) st.mode = s.mode;
    if (s.page) st.page = s.page;
    if (s.open !== undefined) st.open = s.open;
    if (s.cur !== undefined) st.cur = s.cur;
    if (s.say) st.say = s.say;
  }
  return { root, st, tap: !!steps[i].tap, i, setHeld, still };
}

/** Moves a pointer to whichever element carries data-t={target}. */
function useCursor(root: React.RefObject<HTMLDivElement | null>, target: string | null, deps: unknown[]) {
  const [pos, setPos] = useState<{ x: number; y: number } | null>(null);
  const [shown, setShown] = useState(false);
  const measure = useCallback(() => {
    const r = root.current;
    setShown(!!target);
    if (!r || !target) return;
    const el = r.querySelector<HTMLElement>(`[data-t="${target}"]`);
    if (!el) return;
    const a = r.getBoundingClientRect(), b = el.getBoundingClientRect();
    setPos({ x: b.left - a.left + b.width / 2, y: b.top - a.top + b.height / 2 });
  }, [root, target]);
  useLayoutEffect(() => {
    measure();
    const t1 = setTimeout(measure, 450), t2 = setTimeout(measure, 1000);
    return () => { clearTimeout(t1); clearTimeout(t2); };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [measure, ...deps]);
  return shown ? pos : pos ? { ...pos, hidden: true } : null;
}

function Pointer({ pos, tap, i, touch }: { pos: { x: number; y: number; hidden?: boolean } | null; tap: boolean; i: number; touch: boolean }) {
  return (
    <div className={"tr-cur" + (pos && !pos.hidden ? " on" : "") + (touch ? " touch" : "")} style={pos ? { transform: `translate(${pos.x}px, ${pos.y}px)` } : undefined} aria-hidden="true">
      {tap && <i key={i} className="tr-tap" />}
      {touch ? <b className="tr-finger" /> : (
        <svg viewBox="0 0 24 24" width="22" height="22"><path d="M4 2 L4 19 L8.6 14.8 L11.6 21.6 L14.6 20.3 L11.6 13.6 L18 13.6 Z" fill="#111" stroke="#fff" strokeWidth="1.4" strokeLinejoin="round" /></svg>
      )}
    </div>
  );
}

function PageView({ p, mobile, i }: { p: Page; mobile: boolean; i: string }) {
  return (
    <div className="tr-page">
      <img key={i} src={mobile ? p.mobile : p.desktop} alt="" style={{ marginTop: `-${mobile ? p.cm : p.cd}%` }} />
    </div>
  );
}

/* ---------------------------- Central Park Challenge ---------------------------- */

const CP = "/work/central-park-challenge/2027/pages";
const CPC_PAGES: Record<string, Page> = {
  landing: { label: "Landing", desktop: `${CP}/landing-desktop.jpg`, mobile: `${CP}/landing-mobile.jpg`, cd: 11.6, cm: 25 },
  event: { label: "Event Day", desktop: `${CP}/event-day-desktop.jpg`, mobile: `${CP}/event-day-mobile.jpg`, cd: 11.5, cm: 25 },
  fundraise: { label: "Fundraise", desktop: `${CP}/fundraise-desktop.jpg`, mobile: `${CP}/fundraise-mobile.jpg`, cd: 11.85, cm: 25 },
  volunteer: { label: "Volunteer", desktop: `${CP}/volunteer-desktop.jpg`, mobile: `${CP}/volunteer-mobile.jpg`, cd: 11.85, cm: 23.75 },
  sponsor: { label: "Sponsorships", desktop: `${CP}/sponsorships-desktop.jpg`, mobile: `${CP}/sponsorships-mobile.jpg`, cd: 11.5, cm: 23.75 },
  share: { label: "Share CPC", desktop: `${CP}/share-desktop.jpg`, mobile: `${CP}/share-mobile.jpg`, cd: 15.9, cm: 23.75 },
};
const CPC_STEPS: Step[] = [
  { ms: 1500, mode: "d", page: "landing", open: null, cur: null, say: "The 2027 landing page on desktop." },
  { ms: 900, cur: "ev", say: "Event Day sits right in the nav…" },
  { ms: 1900, tap: true, page: "event", say: "…with the day’s schedule and logistics." },
  { ms: 1200, cur: "gi", open: "gi", say: "Get Involved opens the four ways to support." },
  { ms: 800, cur: "dm-volunteer" },
  { ms: 1900, tap: true, page: "volunteer", open: null, say: "Volunteer: every role in one place." },
  { ms: 1700, cur: null, mode: "m", page: "landing", say: "On a phone, Event Day folds into the menu and Get Involved becomes Explore." },
  { ms: 800, cur: "gi" },
  { ms: 1300, tap: true, open: "m", say: "Explore holds every page, next to Donate." },
  { ms: 800, cur: "mm-fundraise" },
  { ms: 2100, tap: true, page: "fundraise", open: null, say: "Fundraise, on a phone." },
  { ms: 1500, cur: null, mode: "d", page: "landing", say: "Back to desktop." },
];
const GI = [["fundraise", "Fundraise"], ["volunteer", "Volunteer"], ["sponsor", "Sponsorships"], ["share", "Share CPC"]];

export function CpcTour() {
  const { root, st, tap, i, setHeld, still } = useTour(CPC_STEPS);
  const wide = st.mode === "d";
  const pos = useCursor(root, st.cur, [st.mode, st.open, i]);
  const p = CPC_PAGES[st.page];
  return (
    <div className="tr" onMouseEnter={() => setHeld(true)} onMouseLeave={() => setHeld(false)}>
      <div ref={root} className={"cnm tour tr-stage" + (still ? " still" : "")} role="img"
        aria-label="Animated tour of the 2027 Central Park Challenge site: a pointer clicks Event Day in the nav and the page changes, opens Get Involved and picks Volunteer, then the window narrows to a phone, where Event Day folds into an Explore menu that holds every page, and Fundraise is opened.">
        <style>{CNM_CSS}</style>
        <div className={`cnm-site ${wide ? "wide" : "narrow"}`}>
          <div className="cnm-head">
            <img className="cnm-logo" src="/work/central-park-challenge/logo-2027.png" alt="" />
            <div className="cnm-tools"><i /><i /><i className="sq" /></div>
          </div>
          <div className="cnm-nav">
            <span className="cnm-donate">Donate</span>
            <div className="cnm-links">
              <span className={"cnm-link ed" + (st.page === "event" && wide ? " cur" : "")} data-t="ev">Event Day</span>
              <span className={`cnm-link gi ${st.open ? "on" : ""}`} data-t="gi">
                <span className="w gi-w">Get Involved</span>
                <span className="w ex-w">Explore</span>
                <span className="car">{st.open ? "▴" : "▾"}</span>
              </span>
            </div>
            <div className={`cnm-menu ${st.open === "gi" ? "show" : ""}`}>
              {GI.map(([id, t], k) => <span key={id} data-t={`dm-${id}`} style={{ transitionDelay: st.open === "gi" ? `${60 + k * 50}ms` : "0ms" }}>{t}</span>)}
            </div>
            <div className={`cnm-menu mob ${st.open === "m" ? "show" : ""}`}>
              <span className="moved" data-t="mm-event">Event Day<em>from the bar</em></span>
              {GI.map(([id, t], k) => <span key={id} data-t={`mm-${id}`} style={{ transitionDelay: st.open === "m" ? `${120 + k * 50}ms` : "0ms" }}>{t}</span>)}
            </div>
          </div>
          {p && <PageView p={p} mobile={!wide} i={`${st.page}-${st.mode}`} />}
        </div>
        <Pointer pos={pos} tap={tap} i={i} touch={!wide} />
      </div>
      <p className="tr-say" aria-hidden="true">{st.say}</p>
    </div>
  );
}

/* ---------------------------- Golf outing ---------------------------- */

const GP = "/work/kevin-carey-legacy-golf-outing/2027/pages";
const GOLF_PAGES: Record<string, Page> = {
  landing: { label: "Landing", desktop: `${GP}/landing-desktop.jpg`, mobile: `${GP}/landing-mobile.jpg`, cd: 10.8, cm: 26.6 },
  golf: { label: "Golf Outing", desktop: `${GP}/golf-outing-desktop.jpg`, mobile: `${GP}/golf-outing-mobile.jpg`, cd: 16, cm: 26.6 },
  dsp: { label: "DSP Awards Dinner", desktop: `${GP}/dsp-dinner-desktop.jpg`, mobile: `${GP}/dsp-dinner-mobile.jpg`, cd: 16, cm: 26.6 },
  sponsor: { label: "Sponsorships", desktop: `${GP}/sponsorships-desktop.jpg`, mobile: `${GP}/sponsorships-mobile.jpg`, cd: 16, cm: 26.6 },
};
const GOLF_STEPS: Step[] = [
  { ms: 1500, mode: "d", page: "landing", open: null, cur: null, say: "The 2027 landing page on desktop." },
  { ms: 900, cur: "g-dsp", say: "Each link is one audience…" },
  { ms: 1900, tap: true, page: "dsp", say: "…dinner guests go to the DSP Awards Dinner…" },
  { ms: 900, cur: "g-sponsor" },
  { ms: 1900, tap: true, page: "sponsor", say: "…and partners go to Sponsorships." },
  { ms: 1700, cur: null, mode: "m", page: "landing", say: "On a phone, the three links fold into one Get Involved menu." },
  { ms: 800, cur: "gi" },
  { ms: 1300, tap: true, open: "m", say: "The call to action is the menu itself." },
  { ms: 800, cur: "gm-golf" },
  { ms: 2100, tap: true, page: "golf", open: null, say: "Play Golf, on a phone." },
  { ms: 1500, cur: null, mode: "d", page: "landing", say: "Back to desktop." },
];

export function GolfTour() {
  const { root, st, tap, i, setHeld, still } = useTour(GOLF_STEPS);
  const wide = st.mode === "d";
  const pos = useCursor(root, st.cur, [st.mode, st.open, i]);
  const p = GOLF_PAGES[st.page];
  const links = [["golf", "Golf Outing"], ["dsp", "DSP Awards Dinner"], ["sponsor", "Sponsorships"]];
  const mobile = [["golf", "Play Golf"], ["dsp", "DSP Awards Dinner"], ["sponsor", "Sponsor"]];
  return (
    <div className="tr" onMouseEnter={() => setHeld(true)} onMouseLeave={() => setHeld(false)}>
      <div ref={root} className={"tr-stage gt" + (still ? " still" : "")} role="img"
        aria-label="Animated tour of the 2027 golf outing site: a pointer clicks DSP Awards Dinner and then Sponsorships in the nav, then the window narrows to a phone, where the three links fold into one Get Involved menu and Play Golf is opened.">
        <div className={`gt-site ${wide ? "wide" : "narrow"}`}>
          <div className="gt-head">
            <img className="gt-logo" src="/work/kevin-carey-legacy-golf-outing/hero/logo.png" alt="" />
            <i className="gt-share" />
          </div>
          <div className="gt-nav">
            <div className="gt-links">
              {links.map(([id, t]) => <span key={id} data-t={`g-${id}`} className={"gt-link" + (st.page === id ? " cur" : "")}>{t}</span>)}
            </div>
            <span className={"gt-mbtn" + (st.open === "m" ? " on" : "")} data-t="gi">Get Involved <i>{st.open === "m" ? "▴" : "▾"}</i></span>
            <div className={"gt-menu" + (st.open === "m" ? " show" : "")}>
              {mobile.map(([id, t], k) => <span key={id} data-t={`gm-${id}`} style={{ transitionDelay: st.open === "m" ? `${60 + k * 60}ms` : "0ms" }}>{t}</span>)}
            </div>
          </div>
          {p && <PageView p={p} mobile={!wide} i={`${st.page}-${st.mode}`} />}
        </div>
        <Pointer pos={pos} tap={tap} i={i} touch={!wide} />
      </div>
      <p className="tr-say" aria-hidden="true">{st.say}</p>
    </div>
  );
}
