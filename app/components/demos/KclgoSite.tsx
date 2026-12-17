"use client";
/* eslint-disable @next/next/no-img-element */

import {
  createContext, createElement, useCallback, useContext, useEffect, useRef, useState,
  type CSSProperties, type ReactNode,
} from "react";
import { Seg, reduced } from "../exhibits/kit";
import "./kclgo-site.css";
import "./kclgo.css";

/* The four 2027 Kevin Carey Legacy Golf Outing microsites, rebuilt from their page sources.
   Markup and CSS follow the live GoFundMe Pro custom blocks (kclgo-site.css is generated from them);
   the motion is added for the case study and switches off with reduced motion. */

const A = "https://assets.classy.org/38764336/";
const L = "/work/kevin-carey-legacy-golf-outing/";
const G = "#004417";

type PageId = "landing" | "golf" | "dsp" | "sponsor";
const URLS: Record<PageId, string> = {
  landing: "give.yai.org/event/2026-yai-golf-outing/e753946",
  golf: "give.yai.org/event/kclgo26-event-info/e849121",
  dsp: "give.yai.org/event/2026-dsp-champion-awards-dinner/e827147",
  sponsor: "give.yai.org/event/kclgo26-sponsorships/e849122",
};
const NAMES: Record<PageId, string> = { landing: "Landing", golf: "Golf Outing", dsp: "DSP Awards Dinner", sponsor: "Sponsorships" };

/* ---------------- plumbing: scroll root, reveal, images ---------------- */

const RootCtx = createContext<HTMLElement | null>(null);
const GoCtx = createContext<(p: PageId) => void>(() => {});

/** True once the element has come into view inside the site frame. */
function useIn<T extends HTMLElement>(threshold = 0.18) {
  const root = useContext(RootCtx);
  const ref = useRef<T>(null);
  const [on, setOn] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el || !root) return;
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setOn(true); io.disconnect(); } }, { root, threshold });
    io.observe(el);
    return () => io.disconnect();
  }, [root, threshold]);
  return [ref, on] as const;
}

type Tag = "div" | "section" | "ul" | "li" | "h1" | "h2" | "p" | "dl";
/** Any element of the page that animates in. m picks the motion (see kclgo.css). */
function R({ as = "div", m = "up", d = 0, className = "", style, children, ...rest }: { as?: Tag; m?: string; d?: number; className?: string; style?: CSSProperties; children?: ReactNode; [k: string]: unknown }) {
  const [ref, on] = useIn<HTMLElement>();
  return createElement(as, { ref, className: `${className} kr kr-${m}${on ? " in" : ""}`, style: { ...style, "--d": d }, ...rest }, children);
}

/** The live image, with a local copy if the live one can't load. */
function Pic({ src, fb, alt = "", className, style }: { src: string; fb?: string; alt?: string; className?: string; style?: CSSProperties }) {
  const [s, setS] = useState(src);
  const ref = useRef<HTMLImageElement>(null);
  const fail = useCallback(() => { if (fb) setS((cur) => (cur === fb ? cur : fb)); }, [fb]);
  useEffect(() => { const i = ref.current; if (i && i.complete && i.naturalWidth === 0) fail(); }, [fail]);
  return <img ref={ref} src={s} alt={alt} className={className} style={style} onError={fail} />;
}

/** A sponsor logo; if the logo can't load, the sponsor's name stands in. */
function Logo({ src, name }: { src: string; name: string }) {
  const [bad, setBad] = useState(false);
  const ref = useRef<HTMLImageElement>(null);
  useEffect(() => { const i = ref.current; if (i && i.complete && i.naturalWidth === 0) setBad(true); }, []);
  return bad ? <span className="ks-logo-name">{name}</span> : <img ref={ref} src={src} alt={name} onError={() => setBad(true)} />;
}

/** Counts a price up from zero when its card comes into view. */
function Price({ v, on }: { v: string; on: boolean }) {
  const n = Number(v.replace(/[^0-9]/g, ""));
  const [x, setX] = useState(n);
  useEffect(() => {
    if (!on || reduced()) { setX(n); return; }
    let raf = 0; const t0 = performance.now(); const dur = 900;
    const tick = (t: number) => { const k = Math.min(1, (t - t0) / dur); setX(Math.round(n * (1 - Math.pow(1 - k, 3)))); if (k < 1) raf = requestAnimationFrame(tick); };
    setX(0); raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [on, n]);
  return <div className="ticket-price">${x.toLocaleString("en-US")}</div>;
}

/** A link inside the recreation: microsite links switch pages, everything else is inert. */
function Go({ to, className, children }: { to?: PageId; className: string; children: ReactNode }) {
  const go = useContext(GoCtx);
  if (!to) return <span className={className}>{children}</span>;
  return <a href={`#${to}`} className={className} onClick={(e) => { e.preventDefault(); go(to); }}>{children}</a>;
}

/** A GoFundMe Pro block: full-bleed band with the block's own background. */
const Blk = ({ bg = G, children }: { bg?: string; children: ReactNode }) => <div className="ks-blk" style={{ background: bg }}>{children}</div>;

/* ---------------- shared pieces ---------------- */

function Header() {
  const go = useContext(GoCtx);
  return (
    <div className="ks-head">
      <a href="#landing" onClick={(e) => { e.preventDefault(); go("landing"); }} aria-label="Kevin Carey Legacy Golf Outing home"><img src={`${L}hero/logo.png`} alt="" /></a>
      <span className="ks-share">⇪ SHARE</span>
    </div>
  );
}

function Nav() {
  const go = useContext(GoCtx);
  const det = useRef<HTMLDetailsElement>(null);
  const pick = (p: PageId) => (e: React.MouseEvent) => { e.preventDefault(); if (det.current) det.current.open = false; go(p); };
  return (
    <div className="ps-nav">
      <div className="ps-nav__inner">
        <div className="ps-nav__links">
          <a href="#golf" onClick={pick("golf")}>Golf Outing</a>
          <a href="#dsp" onClick={pick("dsp")}>DSP Awards Dinner</a>
          <a href="#sponsor" onClick={pick("sponsor")}>Sponsorships</a>
        </div>
        <details className="ps-nav__mobile" ref={det}>
          <summary>Get Involved</summary>
          <div className="ps-nav__mobile-menu">
            <a href="#golf" onClick={pick("golf")}>Play Golf</a>
            <a href="#dsp" onClick={pick("dsp")}>DSP Awards Dinner</a>
            <a href="#sponsor" onClick={pick("sponsor")}>Sponsor</a>
          </div>
        </details>
      </div>
    </div>
  );
}

function Footer() {
  return (
    <div className="ks-foot">
      <div className="ks-foot-in">
        <div>
          <img src={`${L}hero/logo.png`} alt="" />
          <p>YAI<br />220 East 42nd Street, 8th Floor<br />New York, New York 10017 US</p>
        </div>
        <div className="r"><span>Back to top ⌃</span><p>Donor Support<br />events@yai.org<br />212-273-6437</p></div>
      </div>
      <small>Copyright ©2026 · All rights reserved · Privacy Notice · Terms of Use</small>
    </div>
  );
}

function Location() {
  return (
    <R className="ks-loc" m="up">
      <b>North Shore Country Club</b>
      <strong>500 Shore Road, Glen Head, NY 11547</strong>
      <p>Nominated as one of America&apos;s Best Classic Courses, North Shore Country Club is nestled on secluded rolling hills overlooking the Long Island Sound, just 25 miles from New York City.</p>
    </R>
  );
}

function Hero({ title, copy, time, img, strip }: { title: ReactNode; copy: string; time: [string, string]; img: [string, string]; strip: [string, string][] }) {
  return (
    <section className="c-hero" aria-labelledby="hero-title">
      <R className="c-banner" m="banner">
        <Pic src={img[0]} fb={img[1]} />
        <div className="c-copy">
          <h1 id="hero-title">{title}</h1>
          <p>{copy}</p>
        </div>
      </R>
      <div className="c-strip">
        <R as="dl" className="c-meta" m="rise" d={2} aria-label="Event details">
          <div className="c-meta-item"><dt>Date</dt><dd><time dateTime="2027-05-03">Monday, May 3, 2027</time></dd></div>
          <div className="c-meta-item"><dt>Time</dt><dd>{time[0]}<span aria-hidden="true"> – </span><span className="sr-only"> to </span>{time[1]}</dd></div>
          <div className="c-meta-item"><dt>Location</dt><dd>North Shore Country Club</dd></div>
        </R>
        {strip.map(([s, f], i) => <Strip key={s} s={s} f={f} i={i} />)}
      </div>
      <div className="c-spacer" />
    </section>
  );
}
function Strip({ s, f, i }: { s: string; f: string; i: number }) {
  const [ref, on] = useIn<HTMLSpanElement>(0.1);
  return <span ref={ref} className={"ks-strip kr kr-tilt" + (on ? " in" : "")} style={{ "--d": 4 + i * 2, "--r": i ? "5deg" : "-6deg" } as CSSProperties}><Pic src={s} fb={f} /></span>;
}

const ROWS: [string, string][] = [
  ["9:00 AM", "Registration & Brunch"], ["10:00 AM", "Bourbon & Cigar Lounge Opens"], ["11:30 AM", "Shotgun Start"],
  ["12:00 PM", "On Course Activities & Barbecue Lunch"], ["5:00 PM", "Cocktail Hour & DSP Awards Dinner"], ["6:00 PM", "Speaking Program"], ["7:00 PM", "Golf Outing Concludes"],
];
function Schedule() {
  return (
    <section className="event-schedule-centered">
      <div className="schedule-inner">
        <R className="schedule-head ks-rule" m="up">
          <h2>Schedule</h2>
          <h3>Monday, May 3, 2027<br />North Shore Country Club, Glen Head, NY</h3>
        </R>
        <R as="ul" m="list" className="ks-sched">
          {ROWS.map(([t, w], i) => <li key={t} style={{ "--i": i } as CSSProperties}><strong>{t}</strong><span className="pipe" />{w}</li>)}
          <li className="ks-ball" aria-hidden="true" />
        </R>
      </div>
    </section>
  );
}

type Ticket = { t: string; p: string; d: string; img: [string, string]; alt: string };
const FOURSOME: Ticket = { t: "Foursome", p: "$3,750", d: "Bring your team, clients, or colleagues for a memorable day of golf, networking, and impact.", img: [`${A}108a4eba-ba1d-11f1-8285-0effedfe8ce3.webp`, `${L}hero/card-foursome.jpg`], alt: "Golf foursome" };
const SINGLE: Ticket = { t: "Single Golfer", p: "$950", d: "Join fellow supporters and get paired with other golfers for a day of connection and philanthropy.", img: [`${A}0ba37480-ba1d-11f1-bfbc-0a58a9feac02.webp`, `${L}hero/card-single.jpg`], alt: "Single golfer" };
const DINNER: Ticket = { t: "DSP Awards Dinner", p: "$100", d: "Celebrate Direct Support Professionals whose dedication empowers people with intellectual and developmental disabilities every day.", img: [`${A}ef2eb840-a7d5-11f1-a8ec-0a58a9feac02.webp`, `${L}hero/card-dsp.jpg`], alt: "DSP Awards Dinner" };

function Card({ x, i }: { x: Ticket; i: number }) {
  const [ref, on] = useIn<HTMLDivElement>(0.25);
  return (
    <div ref={ref} className={"ticket-card kr kr-card" + (on ? " in" : "")} style={{ "--d": i * 2 } as CSSProperties}>
      <Pic src={x.img[0]} fb={x.img[1]} alt={x.alt} />
      <div className="ticket-card-content"><h3>{x.t}</h3><Price v={x.p} on={on} /><p>{x.d}</p></div>
    </div>
  );
}
function Tickets({ items }: { items: Ticket[] }) {
  return (
    <section className="registration-section">
      <div className="registration-inner">
        <R as="h2" m="up">Drive, Chip, Putt, and See Beyond Disability</R>
        <div className="ticket-grid">{items.map((x, i) => <Card key={x.t} x={x} i={i} />)}</div>
        <R className="ticket-buttons" m="up" d={3}><Go className="pill-btn">Get Tickets</Go><Go className="pill-btn secondary">Donate</Go></R>
      </div>
    </section>
  );
}

/** The two-column pattern every story section shares: an accent rule, a bold headline, the key details, one action, a photo. */
function Split({ cls, h, p, btn, img, imgFirst, children }: { cls: string; h: ReactNode; p: ReactNode; btn?: ReactNode; img: ReactNode; imgFirst?: boolean; children?: ReactNode }) {
  return (
    <section className={`${cls}-section`}>
      <div className={`${cls}-inner`}>
        <R className={`${cls}-copy ks-rule`} m={imgFirst ? "right" : "left"}>
          <h2>{h}</h2><p>{p}</p>{btn}{children}
        </R>
        <R className={`${cls}-image-group ks-photo`} m={imgFirst ? "left" : "right"} d={1}>{img}</R>
      </div>
    </section>
  );
}

function Experience({ h1, copy, img }: { h1?: boolean; copy: string; img: [string, string] }) {
  return (
    <section className="experience-section">
      <div className="experience-banner">
        <R className="experience-image ks-photo" m="left"><Pic className="experience-main" src={img[0]} fb={img[1]} /></R>
        <R className="experience-copy ks-rule" m="right" d={1}>
          {h1 ? <h1>Sponsorships</h1> : <h2>More Than a Day of Golf</h2>}
          <p>{copy}</p>
        </R>
      </div>
    </section>
  );
}

const SPONSORS: [string, string][] = [
  ["Marsh", `${A}8ca18f04-a622-11f1-95d7-0affd32968f5.png`],
  ["PharMerica", "https://pharmerica.com/wp-content/uploads/2020/10/PharMerica-logo_no-tag@2x-e1769723489534.png"],
  ["eVero", "https://www.evero.com/wp-content/uploads/2024/07/eVero-Gray_Large_withpadding-e1721231745643.png"],
  ["Insight", `${A}ec2bb75e-b06a-11f1-a8f2-0a58a9feac02.png`],
  ["Ocean Janitorial", "https://oceanjanitorial.com/Web/media/c904c11b-e36f-4426-b2be-6f76944729b2/5zhbrQ/NEW%20LOGO%20BLUE.png"],
  ["Klear View", "https://www.klearview.com/images/logo.png"],
  ["Enterprise Fleet", "https://www.efleets.com/content/dam/efleets/EFM-logo.svg"],
  ["Imperial Cleaning", "https://imperialcleaning.com/wp-content/uploads/2020/08/ImperialCleaning_2020logo_@2x.png"],
  ["Beacon Protection", "https://beaconprotection.com/wp-content/uploads/2025/11/Beacon-Logo.png"],
  ["Jackson Lewis", "https://seekvectorlogo.net/wp-content/uploads/2020/04/jackson-lewis-vector-logo.png"],
  ["All American PC", `${A}f8dc9a0a-8f58-11f1-b4b3-0a58a9feac02.webp`],
  ["TGIOA", "https://www.tgioa.com/wp-content/themes/tgioa-theme/img/logo.svg"],
  ["Shebitz Law", "https://www.shebitzlaw.com/themes/SBCD2015/images/shebitz_logo_2017.png"],
  ["Amazon Business", "https://static-assets.business.amazon.com/assets/global/images/ab-logos/Amazon_Business_Logo_Horizontal_RGB_Squid_InkSmile_Orange.png"],
];
const DJ: [string, string] = ["D&J Transportation", `${A}710394c6-b06e-11f1-bbef-0a58a9feac02.jpg`];

function PartnersGrid() {
  return (
    <section className="partners">
      <div className="partners-inner">
        <R className="partners-header ks-pop-head" m="up">
          <h2>Thank You to Our Sponsors</h2>
          <p className="partners-intro">The Kevin Carey Legacy Golf Outing is made possible through the generosity of organizations that share YAI&apos;s commitment to creating opportunities for people with intellectual and developmental disabilities.</p>
        </R>
        <div className="partners-grid">
          <R className="partners-row partners-row--top" m="pop">
            <span className="partner-logo"><span className="partner-title">Presenting Sponsor</span><Logo src={DJ[1]} name={DJ[0]} /></span>
          </R>
          <R className="partners-row partners-row--bottom" m="logos" d={2}>
            {SPONSORS.map(([n, s], i) => <span key={n} className="partner-logo" style={{ "--i": i } as CSSProperties}><Logo src={s} name={n} /></span>)}
          </R>
        </div>
      </div>
    </section>
  );
}

function Marquee() {
  const all = [DJ, ...SPONSORS];
  return (
    <section className="partners" aria-labelledby="ks-partners-title">
      <div className="partners-inner">
        <R className="partners-header" m="up"><h2 id="ks-partners-title" className="ks-rule-h">2026 YAI Kevin Carey Legacy Golf Outing Sponsors</h2></R>
        <input type="checkbox" id="ks-marquee-pause" className="marquee-toggle" />
        <label htmlFor="ks-marquee-pause" className="marquee-btn">
          <span className="marquee-icon" aria-hidden="true" />
          <span className="sr-only">Pause logo scrolling</span>
          <span className="marquee-text marquee-text--playing" aria-hidden="true">Pause scrolling</span>
          <span className="marquee-text marquee-text--paused" aria-hidden="true">Resume scrolling</span>
        </label>
        <div className="partners-marquee">
          <div className="partners-track">
            <ul className="partners-set" aria-label="2026 sponsors">{all.map(([n, s]) => <li key={n}><span className="partner-logo"><Logo src={s} name={n} /></span></li>)}</ul>
            <ul className="partners-set" aria-hidden="true">{all.map(([n, s]) => <li key={n}><span className="partner-logo"><Logo src={s} name={n} /></span></li>)}</ul>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------------- the four pages ---------------- */

function Landing() {
  return (
    <div className="pg-landing">
      <Blk bg="#fff">
        <Hero
          title={<>A Day of Golf. <span><em>A Legacy of Inclusion.</em></span></>}
          copy="The YAI Kevin Carey Legacy Golf Outing brings together supporters, partners, and friends for a day of golf, connection, and purpose. Renamed in honor of YAI's former CEO, the outing celebrates a legacy of leadership, inclusion, and opportunity while advancing YAI's mission."
          time={["9:00 AM", "7:00 PM"]}
          img={[`${A}af712fce-a7d2-11f1-80a3-0a58a9feac02.webp`, `${L}hero/green.jpg`]}
          strip={[[`${A}2064d45c-a7d2-11f1-a41a-0ee7887077e1.webp`, `${L}hero/golfer.jpg`], [`${A}126913e6-a81c-11f1-9d61-0a58a9feac02.webp`, `${L}hero/carts.jpg`]]}
        />
      </Blk>
      <Blk bg="#fff"><Tickets items={[FOURSOME, SINGLE, DINNER]} /></Blk>
      <Blk><Schedule /></Blk>
      <Blk bg="#fff">
        <section className="kevin-section">
          <div className="kevin-inner">
            <R className="kevin-content ks-rule" m="left">
              <h2>A Legacy That Continues to Inspire</h2>
              <p>Kevin Carey, YAI&apos;s CEO, passed away on June 30, 2025, following a courageous battle with cancer. As we gather for this year&apos;s outing, we proudly honor Kevin&apos;s impact on YAI, the people it supports, and the community that continues to advance the mission he believed in.</p>
              <Go className="kevin-btn">Learn More About Kevin&apos;s Legacy</Go>
            </R>
            <R className="kevin-image-wrap ks-photo ks-kevin" m="right" d={1}>
              <Pic className="kevin-image" src="https://www.yai.org/sites/default/files/styles/950x500/public/2025-07/website-hero-kevin-carey.jpg?itok=HHsWfkS0" fb={`${L}site/kevin.jpg`} alt="Kevin Carey, former CEO of YAI" />
            </R>
          </div>
        </section>
      </Blk>
      <Blk>
        <Split cls="dsp" imgFirst h="Celebrating Direct Support Professionals"
          p="The evening concludes with the second annual DSP Awards Dinner honoring the professionals whose dedication empowers people with intellectual and developmental disabilities every day."
          btn={<Go to="dsp" className="dsp-btn">Learn More</Go>}
          img={<Pic className="dsp-main" src={DINNER.img[0]} fb={DINNER.img[1]} alt="DSP Awards Dinner" />} />
      </Blk>
      <Blk bg="#fff">
        <Split cls="sponsor" h="Sponsorship Opportunities"
          p="Partner with YAI at one of our premier fundraising events and demonstrate your organization's dedication to neurodiverse inclusion. Our sponsorships range from title recognition and interactive course activations to exclusive hospitality experiences."
          btn={<Go to="sponsor" className="sponsor-btn">Explore Sponsorships</Go>}
          img={<Pic className="sponsor-main" src={`${A}171cd8aa-a7d6-11f1-9c74-0a58a9feac02.webp`} fb={`${L}site/sponsor-landing.jpg`} alt="Sponsorship opportunities at the YAI Kevin Carey Legacy Golf Outing" />}>
          <div className="contact-line">Questions? Contact <u>advancement@yai.org</u></div>
        </Split>
      </Blk>
      <Blk bg="#fff"><PartnersGrid /></Blk>
      <Blk bg="#fff"><Location /></Blk>
      <Blk>
        <section className="about_YAI">
          <div className="yai-container">
            <R className="yai-image-column ks-photo" m="left"><Pic className="yai-image" src={`${A}80a782a0-aad0-11f1-8ec5-0ee3e801b587.webp`} fb={`${L}site/about-yai.jpg`} alt="YAI community members" /></R>
            <R className="yai-content-column ks-rule" m="right" d={1}>
              <h2>About YAI</h2>
              <p>YAI is committed to providing first-rate, essential services for people with intellectual and developmental disabilities and/or behavioral health challenges to enable living, loving, working, and learning in their communities.</p>
              <div className="fundraising-button-group"><Go className="fundraising-button">Learn More</Go></div>
              <p className="yai-meta">YAI is a 501(c)(3) non-profit organization. All donations are tax-deductible. Tax ID: 11-2030172.</p>
            </R>
          </div>
        </section>
      </Blk>
    </div>
  );
}

function GolfPage() {
  return (
    <div className="pg-golf">
      <Blk bg="#fff"><Experience copy="Guests will enjoy an unforgettable day at North Shore Country Club beginning with an executive brunch before heading out for 18 holes of golf. The celebration continues beyond the course with networking, entertainment, tastings, and meaningful connections among the YAI community." img={[`${A}d94dcc64-a7d5-11f1-a533-0a58a9feac02.webp`, `${L}site/experience-golf.jpg`]} /></Blk>
      <Blk><Schedule /></Blk>
      <Blk bg="rgb(248,248,248)"><Tickets items={[FOURSOME, SINGLE]} /></Blk>
      <Blk bg="#fff">
        <section className="highlights-section">
          <div className="highlights-inner">
            <div className="highlight-row">
              <R className="ks-photo ks-hl" m="left"><Pic className="highlight-img" src={`${A}58fbe868-aad0-11f1-a5f6-0ee3e801b587.webp`} fb={`${L}site/dsp-excellence.jpg`} alt="Direct Support Professional Awards Dinner" /></R>
              <R className="highlight-content ks-rule" m="right" d={1}>
                <h2>Celebrating DSP Excellence</h2>
                <p>The evening concludes with a cocktail hour and the second annual DSP Awards Dinner honoring the professionals whose dedication empowers people with intellectual and developmental disabilities every day.</p>
              </R>
            </div>
            <div className="highlight-row highlight-row--reverse">
              <R className="ks-photo ks-hl" m="right"><Pic className="highlight-img" src={`${A}07137118-ba1d-11f1-b630-0a58a9feac02.webp`} fb={`${L}site/auction.jpg`} alt="Auction and raffle items" /></R>
              <R className="highlight-content ks-rule" m="left" d={1}>
                <h2>Auction &amp; Raffles</h2>
                <p>Discover an exciting lineup of signed memorabilia, premium sports tickets, and one of a kind experiences. Featuring a special appearance by Super Bowl Champion David Tyree, every bid and raffle entry helps support YAI&apos;s mission of inclusion and opportunity for people with intellectual and developmental disabilities.</p>
                <Go className="highlight-btn">View Auction Items</Go>
                <div className="highlight-contact">Questions? Contact <u>advancement@yai.org</u></div>
              </R>
            </div>
          </div>
        </section>
      </Blk>
      <Blk bg="#fff"><Location /></Blk>
    </div>
  );
}

function DspPage() {
  const [ref, on] = useIn<HTMLDivElement>(0.25);
  return (
    <div className="pg-dsp">
      <Blk bg="#fff">
        <Hero
          title="DSP Champion Awards Dinner"
          copy="This inspiring evening brings together the YAI community for a special celebration featuring dinner, recognition, and stories that highlight the extraordinary impact of Direct Support Professionals."
          time={["5:00 PM", "7:00 PM"]}
          img={[`${A}5e614358-baa1-11f1-8ee9-0affca7968a5.webp`, `${L}site/dsp-banner.jpg`]}
          strip={[[`${A}61fa192c-baa1-11f1-bdc6-0affca7968a5.webp`, `${L}site/dsp-strip-a.jpg`], [`${A}5a31cd7a-baa1-11f1-b5e1-0effedfe8ce3.webp`, `${L}site/dsp-strip-b.jpg`]]}
        />
      </Blk>
      <Blk bg="rgb(249,249,249)">
        <section className="registration-section">
          <div className="registration-inner">
            <R as="p" className="ticket-intro ks-rule" m="up">Join us as we honor the people whose dedication make inclusion, independence, and opportunity possible every day.</R>
            <div ref={ref} className={"ticket-card kr kr-card" + (on ? " in" : "")}>
              <Pic src={DINNER.img[0]} fb={DINNER.img[1]} alt="DSP Champion Awards Dinner" />
              <div className="ticket-card-content">
                <h3>DSP Champion Awards Dinner</h3>
                <Price v="$100" on={on} />
                <p>Admission includes dinner, drinks, live music, and a celebration program recognizing this year&apos;s DSP Champions.</p>
                <Go className="ticket-btn">Purchase Tickets</Go>
              </div>
            </div>
          </div>
        </section>
      </Blk>
      <Blk bg="#fff"><Location /></Blk>
    </div>
  );
}

function SponsorPage() {
  return (
    <div className="pg-sponsor">
      <Blk bg="#fff"><Experience h1 copy="Connect, compete, and make a difference at the YAI Kevin Carey Legacy Outing. Set against the backdrop of one of New York's premier golf destinations, this signature event brings together supporters and community leaders to champion inclusion and opportunity for people with intellectual and developmental disabilities (I/DD)." img={[`${A}c5392258-ba15-11f1-8d1f-0effedfe8ce3.webp`, `${L}site/experience-sponsor.jpg`]} /></Blk>
      <Blk>
        <section className="dj-section">
          <div className="dj-inner">
            <R className="dj-copy ks-rule" m="left">
              <h2>Beyond the Course</h2>
              <p>For more than 30 years, D&amp;J Transportation has helped people with I/DD access their communities through safe, reliable transportation. This year, they&apos;re the Presenting Sponsor for the outing. As a trusted YAI partner, D&amp;J shares our belief that access creates opportunity, connection, and greater independence for the people we support.</p>
            </R>
            <R className="dj-image-group ks-photo" m="right" d={1}><Pic className="dj-main" src={`${L}site/dj.jpg`} alt="D&J Transportation rider" /></R>
          </div>
        </section>
      </Blk>
      <Blk bg="#fff">
        <Split cls="sponsor" imgFirst h="Partner With Purpose"
          p="Partner with us at this premier event and demonstrate your company's dedication to neurodiverse inclusion. Our sponsorships range from title recognition and interactive course activations to exclusive hospitality experiences."
          btn={<Go className="sponsor-btn">View Sponsorship Deck</Go>}
          img={<Pic className="sponsor-main" src={`${A}bb2d58e2-ba15-11f1-85eb-0effedfe8ce3.webp`} fb={`${L}site/partner-purpose.jpg`} />}>
          <div className="contact-line">Questions? Contact <u>advancement@yai.org</u></div>
        </Split>
      </Blk>
      <Blk bg="#fff"><Marquee /></Blk>
    </div>
  );
}

const PAGES: Record<PageId, () => ReactNode> = { landing: Landing, golf: GolfPage, dsp: DspPage, sponsor: SponsorPage };

/* ---------------- the frame ---------------- */

export default function KclgoSite() {
  const box = useRef<HTMLDivElement>(null);
  const [view, setView] = useState<HTMLDivElement | null>(null);
  const [w, setW] = useState(960);
  const [dev, setDev] = useState<"desktop" | "phone">("desktop");
  const [page, setPage] = useState<PageId>("landing");
  const [cur, setCur] = useState<"" | "kc-cover" | "kc-open">("");
  const [dest, setDest] = useState<PageId>("landing");
  const [mo, setMo] = useState(false);
  const timers = useRef<number[]>([]);

  useEffect(() => {
    setMo(!reduced());
    const el = box.current;
    if (!el) return;
    const ro = new ResizeObserver(([e]) => setW(e.contentRect.width));
    ro.observe(el);
    if (el.clientWidth < 620) setDev("phone");
    return () => { ro.disconnect(); timers.current.forEach(clearTimeout); };
  }, []);

  const go = useCallback((p: PageId) => {
    if (p === page && cur === "") { view?.scrollTo({ top: 0, behavior: reduced() ? "auto" : "smooth" }); return; }
    timers.current.forEach(clearTimeout);
    if (reduced()) { setPage(p); view?.scrollTo({ top: 0 }); return; }
    setDest(p);
    setCur("kc-cover");
    timers.current = [
      window.setTimeout(() => { setPage(p); view?.scrollTo({ top: 0 }); setCur("kc-open"); }, 420),
      window.setTimeout(() => setCur(""), 1000),
    ];
  }, [page, cur, view]);

  const phone = dev === "phone";
  const vw = phone ? 390 : 1280;
  const fw = phone ? Math.min(w - 20, 340) : w - 2; // the site's width inside the frame's border
  const zoom = fw / vw;
  const h = phone ? Math.min(720, Math.round(fw * 2)) : Math.round(fw * 0.62);
  const Page = PAGES[page];

  return (
    <div className="ksx" ref={box}>
      <div className="ksx-top">
        <Seg label="Device" items={[{ id: "desktop", label: "Desktop" }, { id: "phone", label: "Phone" }]} value={dev} onChange={setDev} />
        <span className="ksx-hint">Move between the four microsites with the site&apos;s own nav{phone ? " (tap Get Involved)" : ""}.</span>
      </div>
      <div className={"ksx-frame " + dev} style={{ width: fw + (phone ? 20 : 2) }}>
        {!phone && <div className="ksx-chrome" aria-hidden="true"><i /><i /><i /><span key={page}>{URLS[page]}</span></div>}
        {phone && <div className="ksx-notch" aria-hidden="true" />}
        <div className="ksx-screen">
        <div className="ksx-view" ref={setView} style={{ width: vw, height: h / zoom, zoom } as CSSProperties} tabIndex={0} aria-label={`Rebuilt ${NAMES[page]} microsite, ${phone ? "phone" : "desktop"} view. Scroll inside the frame.`}>
          <RootCtx.Provider value={view}>
            <GoCtx.Provider value={go}>
              <div className={"ks" + (mo ? " kmo" : "")}>
                <Header />
                <Nav />
                {view && <div key={`${page}-${dev}`} className="ks-page"><Page /></div>}
                <Footer />
              </div>
            </GoCtx.Provider>
          </RootCtx.Provider>
        </div>
        <div className={"ksx-curtain " + cur} aria-hidden="true"><i /><b>{NAMES[dest]}</b></div>
        </div>
      </div>
      <div className="ksx-pages" aria-hidden="true">
        {(Object.keys(NAMES) as PageId[]).map((p) => <span key={p} className={p === page ? "on" : ""}>{NAMES[p]}</span>)}
      </div>
    </div>
  );
}
