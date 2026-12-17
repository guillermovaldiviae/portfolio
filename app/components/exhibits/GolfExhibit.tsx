"use client";

import { Artifact, Cards, Entrance, Goals, Island, NextCard, Room, useEx } from "./kit";
import { GolfTickets } from "../demos/Recreated2027";
import { GolfHero } from "../demos/Heroes2027";
import { TensionMerge } from "../demos/Motion2027";
import KclgoSite from "../demos/KclgoSite";
import KclgoWires from "../demos/KclgoWires";

const KC = "/work/kevin-carey-legacy-golf-outing";
const N = `${KC}/2027`;

export default function GolfExhibit() {
  const { jump } = useEx();
  return (
    <>
      <Entrance
        eyebrow="Shipped · YAI · 2026 · UX design, website redesign"
        title="Kevin Carey Legacy Golf Outing"
        lede="Making a corporate golf outing feel like part of YAI’s mission: for the people who play, the sponsors who pay, and the Direct Support Professionals the evening honors."
        meta={[["Role", "UX/UI design & build, brand rollout across web, signage & print, sponsorships"], ["Platform", "GoFundMe Pro (Classy), HTML, CSS"], ["Methods", "Stakeholder reviews with the CEO, leadership, Advancement & Comms, reviews with people YAI supports, wireframing"], ["Timeline", "2026: launch, redesign and a second, full redesign"]]}
        result="Four GoFundMe Pro microsites rebuilt as one site. The site carried every ticket, dinner seat and sponsorship for an outing that beat its $125K goal."
        cover={{ src: `${N}/landing-hero.jpg`, alt: "The golf outing hero: A Day of Golf. A Legacy of Inclusion. over a photo of golfers on the course, with the date, time and location below" }}
        hero={<GolfHero />}
      />


      <Room id="g-context" n={1} name="Context" title="A golf outing renamed for a beloved CEO"
        intro={<>
          <p>YAI renamed its annual golf outing for its former CEO, Kevin Carey, who passed away in 2025. The day ends with the DSP Awards Dinner, honoring the Direct Support Professionals Kevin championed. I designed, built and redesigned the site in 2026. Rain pushed the outing to May 3, 2027, which is the date you’ll see on the pages.</p>
          <p style={{ fontSize: 15, marginTop: 14 }}><a href="#g-process" className="jump" onClick={(e) => { e.preventDefault(); jump("g-process"); }}>Skip to the wireframes and the rebuilt site →</a></p>
        </>} />

      <Room id="g-problem" n={2} name="Problem" title="More than a golf tournament"
        intro={<p>The pages I inherited were a patchwork: fragile layouts, walls of text, accessibility gaps, and content that vanished on phones. The reviews also pulled two ways. Leadership needed it corporate enough to sell to the executives who attend; Comms and the CEO wanted it to finally look like YAI, with the people it supports in the picture.</p>}>
        <TensionMerge />
      </Room>

      <Room id="g-goal" n={3} name="Goal" title="Corporate in structure, YAI at heart"
        intro={<p>One cohesive, confident identity, so the microsites work as one site. Success came down to six things.</p>}>
        <Goals items={[
          "Make the microsites feel like one site, with one confident visual identity.",
          "Build professional credibility for sponsorship and corporate asks, through decisions that add up.",
          "Honor Kevin’s legacy with care. The site is the event’s main digital presence.",
          "Show the YAI community, including the people YAI supports, across the site.",
          "Celebrate DSPs as a profession, not only the year’s honorees.",
          "Give golfers, dinner guests and sponsors each a clear path.",
        ]} />
      </Room>

      <Room id="g-challenge" n={4} name="Challenge" title="Many asks, one site"
        intro={<p>Separate GoFundMe Pro pages, fixed blocks, no site builder and no web team, yet it all had to feel like one site on desktop and phone, accessible with a palette of mostly dark green and white. The DSP Awards Dinner was still being invented while I designed it, so I imagined how it should feel beyond the brief. And every page had to win over sponsors while honoring Kevin without reading like a memorial.</p>} />

      <Room id="g-process" n={5} name="Process" title="Corporate structure, filled with community"
        intro={<>
          <p>I replaced the patchwork with one system, built bottom up: a small set of section patterns, styled once in CSS and reused across every section, microsite and page. In each section, the goal was the same: an attractive headline, with the key details standing out.</p>
          <p>The wireframes follow that process, from the site I inherited to the system that replaced it.</p>
        </>}>
        <KclgoWires />
        <p className="ks-intro">Seven decisions balanced the asks. The ticket section, rebuilt below, shows most of them at once.</p>
        <GolfTickets />
        <Cards items={[
          { label: "5.1 · Corporate enough to sell", text: "Structure, not tone: the date, time and place up top, a price on every ticket, a full schedule and a presenting-sponsor slot." },
          { label: "5.2 · Community in", text: "Photos of the people YAI supports and the DSPs beside them, so the site looks like YAI, not just a golf course." },
          { label: "5.3 · DSPs at large", text: "A first draft read like a list of winners. The shipped section celebrates the whole profession, with “snapshots of their life.”" },
          { label: "5.4 · Lead with dark green", text: "Advancement asked to keep the green from past years. The system leads with the dark green, from the nav to the footer, for a clean corporate presentation that companies want to put their logo next to." },
        ]} />
        <div style={{ marginTop: 10 }}><Cards items={[
          { label: "5.5 · Bolder headlines", text: "Every section opens with a bold headline and puts the key details where they stand out, instead of a wall of text." },
          { label: "5.6 · A rhythm for the scroll", text: "Alternating backgrounds make cards stand out without breaking the page’s order, and give the page a rhythm as you scroll down." },
          { label: "5.7 · One accent, one set of styles", text: "One accent and the same CSS patterns in every section of every microsite, so the whole event reads as one site." },
        ]} /></div>
        <Artifact title="Version 1 to version 2" taught="The first redesign took the dinner from a line item to its own ticket card. The second takes it from a ticket to a celebration.">
          <Island id="golf-compare" />
        </Artifact>
      </Room>

      <Room id="g-solution" n={6} name="Solution" title="Four microsites, one site" how="Use the site's nav · switch to Phone"
        intro={<p>The four microsites, rebuilt here from their live page sources with the same markup and CSS. The motion is added for this case study. Move between the four pages with the custom nav, the way a guest would, and switch to a phone to see the Get Involved menu.</p>}>
        <KclgoSite />
      </Room>

      <Room id="g-reflection" n={7} name="Reflection" last>
        <div style={{ display: "grid", gap: 16 }}>
          <NextCard title="What I learned">
            <p>When two stakeholders want opposite things, look for what each one is really asking for. “More corporate” meant clear prices, a schedule and visible sponsors, not a colder tone, which left room for the community Comms and the CEO wanted to see.</p>
          </NextCard>
          <NextCard title="What’s next">
            <p>After the outing, I’ll compare dinner attendance and sponsorships with last year’s. Next I’d give each year’s DSP honorees a lasting page beyond the event, and find ways for the people YAI supports to take part in the day itself, not only appear in its photos.</p>
          </NextCard>
        </div>
      </Room>
    </>
  );
}
