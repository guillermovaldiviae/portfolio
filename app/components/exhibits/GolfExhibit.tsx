"use client";

import { Artifact, Bars, Cards, Count, Entrance, Figure, GoalRing, Goals, Island, NextCard, Pair, Room, Step, Stepper, Tile, Voices, useEx, useSeen, reduced } from "./kit";
import { type SitePage } from "../demos/Golf2027";
import { GolfTickets } from "../demos/Recreated2027";
import { GolfHero } from "../demos/Heroes2027";
import { TensionMerge } from "../demos/Motion2027";
import { GolfTour } from "../demos/Tour2027";

const KC = "/work/kevin-carey-legacy-golf-outing";
const N = `${KC}/2027`;
const P = `${N}/pages`;

/* Artifact · 2026: the review of the first version */
const REVIEW = [
  { what: "It leaned somber", why: "The logo sat over a dimmed, full-bleed photo. Dark and heavy for an event meant to celebrate a life’s work.", img: `${KC}/compare/hero-before.jpg`, alt: "Version 1 hero: the logo over a dimmed golf course photo" },
  { what: "The dinner was a line item", why: "Prices sat in grey rows, with the DSP Awards Dinner as one more line.", img: `${KC}/compare/tickets-before.jpg`, alt: "Version 1 tickets: grey rows of prices" },
  { what: "Sponsors got one sentence", why: "Sponsorship was tucked into one sentence with an underlined link. Easy for a partner to scroll past.", img: `${KC}/compare/sponsor-cta-v1.jpg`, alt: "Version 1 sponsor call to action: one sentence and a link" },
];

const PAGES: SitePage[] = [
  { id: "landing", label: "Landing", desktop: `${P}/landing-desktop.jpg`, mobile: `${P}/landing-mobile.jpg`, alt: "The 2027 golf outing landing page: hero, tickets, schedule, Kevin's legacy, the DSP celebration, sponsorship opportunities, sponsor wall, and About YAI" },
  { id: "golf", label: "Golf Outing", desktop: `${P}/golf-outing-desktop.jpg`, mobile: `${P}/golf-outing-mobile.jpg`, alt: "Golf Outing page: More Than a Day of Golf, schedule, tickets, Celebrating DSP Excellence, and Auction & Raffles" },
  { id: "dsp", label: "DSP Awards Dinner", desktop: `${P}/dsp-dinner-desktop.jpg`, mobile: `${P}/dsp-dinner-mobile.jpg`, alt: "DSP Champion Awards Dinner page: hero, the dinner ticket, and the venue" },
  { id: "sponsor", label: "Sponsorships", desktop: `${P}/sponsorships-desktop.jpg`, mobile: `${P}/sponsorships-mobile.jpg`, alt: "Sponsorships page: the presenting sponsor's story, Partner With Purpose, and a scrolling sponsor wall" },
];

/** Fifteen squares, one per 2026 sponsor, that fill in when seen. */
function Sponsors() {
  const [ref, seen] = useSeen<HTMLDivElement>();
  return (
    <div ref={ref} className="sq15" aria-hidden="true">
      {Array.from({ length: 15 }).map((_, k) => (
        <i key={k} className={seen ? "on" : ""} style={{ transitionDelay: reduced() ? "0ms" : `${120 + k * 70}ms` }} />
      ))}
    </div>
  );
}

export default function GolfExhibit() {
  const { jump } = useEx();
  return (
    <>
      <Entrance
        eyebrow="Shipped · YAI · 2026–2027 · UX design, website redesign"
        title="Kevin Carey Legacy Golf Outing"
        lede="Making a corporate golf outing feel like part of YAI’s mission: for the people who play, the sponsors who pay, and the Direct Support Professionals the evening honors."
        meta={[["Role", "UX/UI design & build, brand rollout across web, signage & print, sponsorships"], ["Platform", "GoFundMe Pro (Classy), HTML, CSS"], ["Methods", "Stakeholder reviews with the CEO, leadership, Advancement & Comms, reviews with people YAI supports, wireframing"], ["Timeline", "2026 launch & redesign · 2027 redesign for May 3, 2027"]]}
        result="2026: $131K raised against a $125K goal, 15 of 15 sponsorships secured. 2027: a corporate structure filled with the YAI community."
        cover={{ src: `${N}/landing-hero.jpg`, alt: "The 2027 golf outing hero: A Day of Golf. A Legacy of Inclusion. over a photo of golfers on the course, with the date, time and location below" }}
        hero={<GolfHero />}
      />


      <Room id="g-context" n={1} name="Context" title="A golf outing renamed for a beloved CEO"
        intro={<>
          <p>In 2026 YAI renamed its annual golf tournament to honor its former CEO, Kevin Carey, who passed away in 2025. The day ends with the DSP Awards Dinner, honoring Direct Support Professionals (DSPs): the frontline staff Kevin championed, who have long gone unnoticed and underpaid.</p>
          <p>I launched and redesigned the site in 2026 and redesigned it again for 2027, reviewing each version with the CEO, leadership, Advancement, Communications and people YAI supports.</p>
          <p style={{ fontSize: 15, marginTop: 14 }}><a href="#g-impact" className="jump" onClick={(e) => { e.preventDefault(); jump("g-impact"); }}>Skip to the impact →</a></p>
        </>}>
        <GolfTour />
        <Artifact title="The review of version 1" taught="“A legacy, not a memorial” was set here, in 2026. Every 2027 decision still starts from it.">
          <Stepper items={REVIEW} />
        </Artifact>
      </Room>

      <Room id="g-problem" n={2} name="Problem" title="More than a golf tournament"
        intro={<p>The outing had always felt cut off from YAI’s mission and its other events, with a very different crowd. For 2027 the reviews pulled in two directions: leadership wanted it to feel corporate enough to sell, because many of their own contacts attend, while Comms and the CEO wanted it to finally look like YAI.</p>}>
        <TensionMerge />
        <Voices items={[
          { who: "Chief Administrative Officer & General Counsel", said: "Make it more of a corporate feel." },
          { who: "Communications", said: "Where are the people we support?" },
          { who: "CEO", said: "This event has potential to be so much more, let’s make it look as such." },
          { who: "CEO", said: "Where’s the diversity? It’s just a sea of the same people." },
        ]} />
      </Room>

      <Room id="g-goal" n={3} name="Goal" title="Corporate in structure, YAI at heart"
        intro={<p>Out of the reviews, success for 2027 came down to five things.</p>}>
        <Goals items={[
          "Feel polished enough to sell tickets and sponsorships to the executives who attend.",
          "Show the YAI community, including the people YAI supports, across the site.",
          "Celebrate DSPs as a profession, not only the year’s honorees.",
          "Keep the event recognizable to returning guests and sponsors.",
          "Give golfers, dinner guests and sponsors each a clear path.",
        ]} />
      </Room>

      <Room id="g-challenge" n={4} name="Challenge" title="Many asks, one site">
        <Cards items={[
          { label: "Two audiences", text: "Most guests are sponsors and executives. The mission is about people they rarely see at a golf course." },
          { label: "Honoring Kevin", text: "Celebrate his legacy without the site reading like a memorial." },
          { label: "The platform", text: "GoFundMe Pro’s fixed page blocks, no site builder, and no web team: anything beyond the stock layout, I designed and built." },
          { label: "Three paths", text: "Golf, the DSP dinner and sponsorships each needed their own page and call to action." },
        ]} />
      </Room>

      <Room id="g-process" n={5} name="Process" title="Corporate structure, filled with community"
        intro={<p>Four decisions balanced the asks. The ticket section, rebuilt below, shows all of them at once.</p>}>
        <GolfTickets />
        <Cards items={[
          { label: "5.1 · Corporate enough to sell", text: "Structure, not tone: the date, time and place up top, a price on every ticket, a full schedule and a presenting-sponsor slot." },
          { label: "5.2 · Community in", text: "Photos of the people YAI supports and the DSPs beside them, so the site looks like YAI, not just a golf course." },
          { label: "5.3 · DSPs at large", text: "A first draft read like a list of winners. The shipped section celebrates the whole profession, with “snapshots of their life.”" },
          { label: "5.4 · Go with green", text: "Advancement asked to keep the green from past years. It now runs from the nav to the footer." },
        ]} />
        <Artifact title="Version 1 to version 2" taught="2026 took the dinner from a line item to its own ticket card. 2027 takes it from a ticket to a celebration.">
          <Island id="golf-compare" />
        </Artifact>
      </Room>

      <Room id="g-impact" n={6} name="Impact" title="What the 2026 site raised"
        intro={<p>Results from 2026, a team effort. I secured all 15 sponsorships and managed logistics with the golf course and internal teams. The 2027 site launches for Monday, May 3, 2027.</p>}>
        <div className="impact">
          <Tile><GoalRing raised={131} goal={125} cap="Raised Jul–Sep 2026, beating the $125K goal" /></Tile>
          <Tile>
            <Count to={6.5} prefix="+" suffix="%" dec={1} />
            <Bars rows={[{ label: "2025", w: 94, value: "$123K" }, { label: "2026", w: 100, value: "$131K", now: true }]} />
            <div className="cap">Raised, year over year</div>
          </Tile>
          <Tile><Count to={15} /><Sponsors /><div className="cap">Corporate sponsors, 15 of 15 secured</div></Tile>
          <Tile><span className="num">150–200</span><div className="cap">Dinner guests celebrating Direct Support Professionals, with 100 golfers on the course</div></Tile>
        </div>
      </Room>

      <Room id="g-reflection" n={7} name="Reflection" last>
        <div style={{ display: "grid", gap: 16 }}>
          <NextCard title="What I learned">
            <p>When two stakeholders want opposite things, look for what each one is really asking for. “More corporate” meant clear prices, a schedule and visible sponsors, not a colder tone, which left room for the community Comms and the CEO wanted to see.</p>
          </NextCard>
          <NextCard title="What’s next">
            <p>After May 3, I’ll compare dinner attendance and sponsorships with 2026. Next I’d give each year’s DSP honorees a lasting page beyond the event, and find ways for the people YAI supports to take part in the day itself, not only appear in its photos.</p>
          </NextCard>
        </div>
      </Room>
    </>
  );
}
