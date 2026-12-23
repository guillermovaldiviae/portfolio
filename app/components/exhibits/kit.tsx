"use client";
/* eslint-disable @next/next/no-img-element */

import { createContext, useContext, useEffect, useLayoutEffect, useRef, useState, type CSSProperties, type ReactNode, type RefObject } from "react";
import Demo, { type DemoId } from "../demos";

/* ------------------------------------------------------------------
   Building blocks shared by every case study exhibit.
   Styles live in app/exhibit.css (scoped to .ex).
   ------------------------------------------------------------------ */

export const reduced = () => typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/** Lets pieces inside an exhibit enlarge an image or jump to a step. */
export const ExCtx = createContext<{ zoom: (src: string, alt: string) => void; jump: (id: string) => void }>({ zoom: () => {}, jump: () => {} });
export const useEx = () => useContext(ExCtx);

/** True once the element has scrolled into view. */
export function useSeen<T extends HTMLElement>(threshold = 0.25) {
  const ref = useRef<T>(null);
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setSeen(true); io.disconnect(); } }, { threshold });
    io.observe(el);
    return () => io.disconnect();
  }, [threshold]);
  return [ref, seen] as const;
}

/** Fades and lifts its contents the first time they scroll into view. */
export function Reveal({ className = "", children, style }: { className?: string; children: ReactNode; style?: CSSProperties }) {
  const [ref, seen] = useSeen<HTMLDivElement>(0.15);
  return <div ref={ref} className={`rv ${seen ? "in" : ""} ${className}`} style={style}>{children}</div>;
}

type CountOpts = { prefix?: string; suffix?: string; dec?: number; ms?: number; delay?: number; needsScroll?: boolean };
const countText = (x: number, prefix = "", suffix = "", dec = 0) => prefix + (dec ? x.toFixed(dec) : Math.round(x).toLocaleString("en-US")) + suffix;

/** Plays a count-up over an element without ever changing its text. The element always holds the
 *  real value, so ATS scanners, search engines, screen readers, PDFs and copy-paste all read it.
 *  The moving digits are drawn by CSS from the data-count attribute (see app/globals.css). */
export function useCountUp(ref: RefObject<HTMLElement | null>, run: boolean, to: number, { prefix = "", suffix = "", dec = 0, ms = 1500, delay = 0, needsScroll = false }: CountOpts = {}) {
  useLayoutEffect(() => {
    const el = ref.current;
    // needsScroll: a full-page screenshot "sees" everything without scrolling, so it gets the final numbers.
    if (!el || !run || reduced() || (needsScroll && window.scrollY === 0)) return;
    const show = (p: number) => el.setAttribute("data-count", countText(to * (1 - Math.pow(1 - p, 3)), prefix, suffix, dec));
    let raf = 0, t0 = 0;
    const step = (t: number) => {
      if (!t0) t0 = t;
      const p = Math.min(1, Math.max(0, (t - t0 - delay) / ms));
      if (p === 1) { el.removeAttribute("data-count"); return; }
      show(p);
      raf = requestAnimationFrame(step);
    };
    show(0);
    raf = requestAnimationFrame(step);
    return () => { cancelAnimationFrame(raf); el.removeAttribute("data-count"); };
  }, [ref, run, to, prefix, suffix, dec, ms, delay, needsScroll]);
}

/** A number that counts up when it scrolls into view. Its text is the real value the whole time. */
export function Count({ to, prefix = "", suffix = "", dec = 0, ms = 1500, className = "num tab", inline = false }: { to: number; prefix?: string; suffix?: string; dec?: number; ms?: number; className?: string; inline?: boolean }) {
  const [ref, seen] = useSeen<HTMLSpanElement>(0);
  useCountUp(ref, seen, to, { prefix, suffix, dec, ms, needsScroll: true });
  return <span ref={ref} className={className} style={{ display: inline ? "inline-block" : "block" }}>{countText(to, prefix, suffix, dec)}</span>;
}

/** A ring that fills toward a fundraising goal, with the amount raised beside it. Values in thousands. */
export function GoalRing({ raised, goal, cap }: { raised: number; goal: number; cap?: string }) {
  const [ref, seen] = useSeen<HTMLDivElement>();
  const pct = Math.round((raised / goal) * 100);
  const C = 2 * Math.PI * 62;
  return (
    <div ref={ref} className="ex-ringwrap">
      <svg className="ex-ring" viewBox="0 0 150 150" role="img" aria-label={`${pct} percent of the $${goal} thousand dollar goal`}>
        <circle className="trk" cx="75" cy="75" r="62" />
        <circle className="val" cx="75" cy="75" r="62" style={{ strokeDasharray: C, strokeDashoffset: seen ? C * (1 - Math.min(1, pct / 100)) : C }} />
        <text x="75" y="80" textAnchor="middle" className="tab">{`${pct}%`}</text>
        <text x="75" y="98" textAnchor="middle" className="rs">of goal</text>
      </svg>
      <div style={{ display: "grid", gap: 6 }}>
        <Count to={raised} prefix="$" suffix="K" />
        <div className="cap">{cap ?? `Raised toward a $${goal}K goal`}</div>
      </div>
    </div>
  );
}

/** Before/after bars that grow when they scroll into view. */
export function Bars({ rows }: { rows: { label: string; w: number; value: string; now?: boolean }[] }) {
  const [ref, seen] = useSeen<HTMLDivElement>();
  return (
    <div ref={ref} className="bars">
      {rows.map((r) => (
        <div key={r.label} className={"brow" + (r.now ? " now" : "")}>
          <span>{r.label}</span>
          <div className="tr"><i style={{ width: seen ? `${r.w}%` : 0 }} /></div>
          <b className="tab">{r.value}</b>
        </div>
      ))}
    </div>
  );
}

/** A numbered step: label on the left, story on the right, then the interactive piece. */
export function Room({ id, n, name, title, how, children, intro, last }: { id: string; n: number; name: string; title?: string; how?: string; children?: ReactNode; intro?: ReactNode; last?: boolean }) {
  const no = String(n).padStart(2, "0");
  return (
    <section className={"room" + (last ? " col" : "")} id={id} data-room={name}>
      <div className={"wall" + (last ? "" : " col")}>
        <div className="wall-no"><b>{no}</b>{name}</div>
        {last ? (
          children
        ) : (
          <div>
            {title && <h3>{title}</h3>}
            {intro}
            {how && <div className="how">{how}</div>}
          </div>
        )}
      </div>
      {!last && children}
    </section>
  );
}

/** One of the site's interactive demos, embedded in an exhibit. */
export const Island = ({ id }: { id: DemoId }) => <div className="island"><Demo id={id} /></div>;

/** An image you can click to enlarge. */
export function Zoom({ src, alt, className = "", style }: { src: string; alt: string; className?: string; style?: CSSProperties }) {
  const { zoom } = useEx();
  return <img src={src} alt={alt} className={"zoomable " + className} style={style} loading="lazy" onClick={() => zoom(src, alt)} />;
}

export function Figure({ src, alt, caption }: { src: string; alt: string; caption: string }) {
  return (
    <Reveal>
      <figure className="clean"><Zoom src={src} alt={alt} /><figcaption>{caption}</figcaption></figure>
    </Reveal>
  );
}

export function Entrance({ eyebrow, title, lede, meta, result, cover, hero }: { eyebrow: string; title: string; lede: string; meta: [string, string][]; result?: string; cover?: { src: string; alt: string }; hero?: ReactNode }) {
  return (
    <>
      <header className="col entrance">
        <div className="eyebrow">{eyebrow}</div>
        <h1 id="exTitle">{title}</h1>
        <p className="lede">{lede}</p>
        <dl className="meta">
          {meta.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}
          {result && <div className="meta-result"><dt>Result</dt><dd>{result}</dd></div>}
        </dl>
      </header>
      {hero ? <div className="cover">{hero}</div> : cover && <Reveal className="cover"><Zoom src={cover.src} alt={cover.alt} /></Reveal>}
    </>
  );
}

export const Tile = ({ children, wide = false }: { children: ReactNode; wide?: boolean }) => <div className={"tile" + (wide ? " wide" : "")}>{children}</div>;

/** Results in one horizontal row (it scrolls sideways on phones). `was` shows the earlier value under the number. */
export type Stat = { to: number; prefix?: string; suffix?: string; dec?: number; label: string; was?: string };
export function Stats({ items }: { items: Stat[] }) {
  return (
    <div className="stats" tabIndex={0} role="group" aria-label="Results">
      <ul style={{ "--n": items.length } as CSSProperties}>
        {items.map(({ label, was, ...n }) => (
          // The {" "}s keep one number from running into the next when a scanner strips the tags.
          <li key={label}><Count {...n} />{" "}<b>{label}</b>{" "}{was && <span className="tab">{was}</span>}{" "}</li>
        ))}
      </ul>
    </div>
  );
}

/** A segmented row of buttons. */
export function Seg<T extends string | number>({ items, value, onChange, label }: { items: { id: T; label: string }[]; value: T; onChange: (v: T) => void; label: string }) {
  return (
    <div className="seg" role="group" aria-label={label}>
      {items.map((it) => (
        <button key={String(it.id)} type="button" aria-pressed={value === it.id} onClick={() => onChange(it.id)}>{it.label}</button>
      ))}
    </div>
  );
}

/** A list of moments on the left, one large image on the right. */
export type StepItem = { when?: string; what: string; why: string; img?: string; alt?: string; node?: ReactNode };
export function Stepper({ items }: { items: StepItem[] }) {
  const [i, setI] = useState(0);
  const [shown, setShown] = useState(0);
  const [fade, setFade] = useState(false);
  useEffect(() => { setI(0); setShown(0); }, [items]);
  const pick = (k: number) => {
    setI(k);
    if (reduced()) { setShown(k); return; }
    setFade(true);
    setTimeout(() => { setShown(k); setFade(false); }, 180);
  };
  const it = items[shown] ?? items[0];
  return (
    <div className="jx">
      <ol className="jlist">
        {items.map((x, k) => (
          <li key={x.what}>
            <button type="button" aria-pressed={k === i} onClick={() => pick(k)}>
              <span className="when">{k + 1}{x.when ? ` · ${x.when}` : ""}</span>
              <span className="what">{x.what}</span>
              <span className="why">{x.why}</span>
            </button>
          </li>
        ))}
      </ol>
      <div className="jstage">
        {it.node ?? <Zoom src={it.img!} alt={it.alt ?? ""} className={fade ? "swap" : ""} />}
      </div>
    </div>
  );
}

export function NextCard({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="next-card">
      <b>{title}</b>
      {children}
    </div>
  );
}

/* ------------------------------------------------------------------
   2027 additions
   ------------------------------------------------------------------ */

/** A piece of earlier work, folded away: the label says what it taught, opening it shows the piece. */
export function Artifact({ year = "2026", title, taught, children }: { year?: string; title: string; taught: string; children: ReactNode }) {
  const [open, setOpen] = useState(false);
  return (
    <details className="artifact" onToggle={(e) => setOpen((e.currentTarget as HTMLDetailsElement).open)}>
      <summary>
        <span className="art-tag">Artifact · {year}</span>
        <span className="art-txt"><b>{title}</b><span>{taught}</span></span>
        <span className="art-open" aria-hidden="true">{open ? "Close" : "Open"}</span>
      </summary>
      {open && <div className="art-body">{children}</div>}
    </details>
  );
}

/** Reviewer quotes from the research, each tagged with who said it. */
export type Voice = { who: string; said: string; note?: string; tone?: "push" | "pull" };
export function Voices({ items, vs }: { items: Voice[]; vs?: boolean }) {
  return (
    <div className={"voices" + (vs ? " vs" : "")}>
      {items.map((v) => (
        <Reveal key={v.said} className={"voice " + (v.tone ?? "")}>
          <div className="lbl">{v.who}</div>
          <p>“{v.said}”</p>
          {v.note && <div className="v-note">{v.note}</div>}
        </Reveal>
      ))}
    </div>
  );
}

/** Two images side by side, each with a small label above it. */
export function Pair({ a, b }: { a: { src: string; alt: string; label: string }; b: { src: string; alt: string; label: string } }) {
  return (
    <Reveal className="pair2x">
      {[a, b].map((x) => (
        <figure key={x.src} className="clean">
          <div className="lbl">{x.label}</div>
          <Zoom src={x.src} alt={x.alt} />
        </figure>
      ))}
    </Reveal>
  );
}

/** Goals as sticky notes on a collaboration board: they land one by one when the board scrolls into view. */
const TILT = [-2.2, 1.6, -0.8, 2.4, -1.6, 1];
export function Goals({ items, aside, palette }: { items: string[]; aside?: ReactNode; palette?: string[] }) {
  const [ref, seen] = useSeen<HTMLDivElement>(0.25);
  const cols = palette ?? ["c0", "c1", "c2", "c3"];
  return (
    <div ref={ref} className={"board" + (seen ? " in" : "")}>
      <ol className="stickies" style={{ "--n": items.length } as CSSProperties}>
        {items.map((g, i) => (
          <li key={g} className={`sticky ${cols[i % cols.length]}`} style={{ "--r": `${TILT[i % TILT.length]}deg`, "--i": i } as CSSProperties}>
            <b className="tab">Goal {i + 1}</b>
            <span>{g}</span>
          </li>
        ))}
      </ol>
      {aside}
    </div>
  );
}

/** Small labeled cards, e.g. constraints or lenses. */
export function Cards({ items }: { items: { label: string; text: string }[] }) {
  return (
    <div className="hub-notes">
      {items.map((c) => <div key={c.label}><div className="lbl">{c.label}</div><p>{c.text}</p></div>)}
    </div>
  );
}

/** One step inside the Process section: a numbered subheading, a short story, then the work. */
export function Step({ n, title, intro, how, children }: { n: string; title: string; intro?: ReactNode; how?: string; children?: ReactNode }) {
  return (
    <div className="pstep">
      <div className="pstep-head">
        <h3><span className="tab">{n}</span>{title}</h3>
        {intro}
        {how && <div className="how">{how}</div>}
      </div>
      {children}
    </div>
  );
}

/** A visual-first band right under the header: the finished work, before the story. */
export function Showcase({ label, title, intro, children }: { label: string; title: string; intro?: ReactNode; children: ReactNode }) {
  return (
    <section className="showcase" aria-label={title}>
      <div className="sc-lbl">{label}</div>
      <div className="sc-head"><h2>{title}</h2>{intro}</div>
      <div className="sc-body">{children}</div>
    </section>
  );
}
