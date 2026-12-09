"use client";

import { Artifact, Bars, Count, Entrance, Figure, GoalRing, Island, NextCard, Pair, Room, Stepper, Tile, Voices, useSeen, reduced } from "./kit";
import { GolfDsp, PageBrowser, type SitePage } from "../demos/Golf2027";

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
  return (
    <>
      <Entrance
        eyebrow="Shipped · YAI · 2026–2027 · Website redesign"
        title="Kevin Carey Legacy Golf Outing"
        lede="Making a corporate golf outing feel like part of YAI’s mission: for the people who play, the sponsors who pay, and the Direct Support Professionals the evening honors."
        meta={[["Role", "Web design & build, brand rollout, sponsorships, event logistics"], ["Platform", "GoFundMe Pro (Classy)"], ["Reviewers", "CEO, Chief Administrative Officer, General Counsel, Advancement, Comms, people YAI supports"], ["Event", "Monday, May 3, 2027 · North Shore Country Club"]]}
        cover={{ src: `${N}/landing-hero.jpg`, alt: "The 2027 golf outing hero: A Day of Golf. A Legacy of Inclusion. over a photo of golfers on the course, with the date, time and location below" }}
      />

      <Room id="g-tension" n={1} name="The tension" title="More than a golf tournament"
        intro={<>
          <p>YAI’s golf outing was renamed in 2026 to honor its former CEO, Kevin Carey. For 2027 the reviews pulled in two directions. Leadership wanted it to feel corporate enough to sell, because many of their own contacts attend. Comms and the CEO wanted it to finally look like YAI.</p>
          <p>Both were right. The design keeps a corporate structure and fills it with the YAI community, and the headline says both: “A Day of Golf. A Legacy of Inclusion.”</p>
        </>}>
        <Voices vs items={[
          { who: "Chief Administrative Officer & General Counsel", said: "Make it more of a corporate feel.", note: "To help sell the event and bring in sponsors.", tone: "push" },
          { who: "Communications", said: "Where are the people we support?", note: "Their recurring question: the outing had always felt cut off from YAI’s mission and its other events." },
          { who: "CEO", said: "This event has potential to be so much more, let’s make it look as such." },
          { who: "CEO", said: "Where’s the diversity? It’s just a sea of the same people." },
        ]} />
        <Pair
          a={{ src: `${KC}/compare/hero-after.jpg`, alt: "2026 hero: a bright collage of golfers in a leaf crop, framed in green", label: "2026 · landing hero" }}
          b={{ src: `${N}/dsp-hero.jpg`, alt: "2027 DSP Champion Awards Dinner hero: a portrait of a Direct Support Professional, with photos of DSPs and the people they support below", label: "2027 · DSP dinner hero" }}
        />
        <Artifact title="The review of version 1" taught="“A legacy, not a memorial” was set here, in 2026. Every 2027 decision still starts from it.">
          <Stepper items={REVIEW} />
        </Artifact>
      </Room>

      <Room id="g-structure" n={2} name="The structure" title="Corporate enough to sell"
        intro={<>
          <p>The answer to “more corporate” was structure, not tone: the date, time and place up top, priced ticket cards, a full schedule for the day, a sponsorship section with a direct contact, and a presenting-sponsor slot.</p>
          <p>The photos and the DSP section carry the community. The layout carries the polish. Even the presenting sponsor’s story ties back to the mission: a transportation partner that helps people with I/DD get around their communities.</p>
        </>}>
        <Pair
          a={{ src: `${N}/tickets.jpg`, alt: "Drive, Chip, Putt, and See Beyond Disability: ticket cards for a Foursome at $3,750, a Single Golfer at $950, and the DSP Awards Dinner at $100", label: "Tickets" }}
          b={{ src: `${N}/presenting-sponsor.jpg`, alt: "Beyond the Course: the presenting sponsor's story beside a photo of a wheelchair user boarding an accessible van", label: "Presenting sponsor" }}
        />
        <Figure src={`${N}/schedule.jpg`} alt="Schedule for Monday, May 3, 2027, from registration and brunch at 9 AM to the end of the outing at 7 PM" caption="The day, hour by hour" />
        <Artifact title="Three links, three audiences" taught="The 2026 nav (Golf Outing, DSP Awards Dinner, Sponsorships) held up for 2027 unchanged.">
          <Island id="golf-nav" />
        </Artifact>
      </Room>

      <Room id="g-dsps" n={3} name="The honorees" title="Celebrating DSPs at large" how="Compare the first direction with what shipped"
        intro={<>
          <p>The DSP Awards Dinner is what makes the day more than a tournament. Comms asked me to “find a way to celebrate them.” After the first designs, they pushed further: make it a celebration of DSPs at large, and less like “are these the people who won?”</p>
          <p>A person we support asked for the human side. The section now honors the profession, with photos of DSPs among the people they support.</p>
        </>}>
        <Voices items={[
          { who: "Communications", said: "Make it more of a general celebration of DSPs at large and less like “are these the people who won?”" },
          { who: "A person YAI supports", said: "I want to see snapshots of their life." },
        ]} />
        <GolfDsp />
        <Pair
          a={{ src: `${N}/dsp-tickets.jpg`, alt: "DSP Champion Awards Dinner ticket card at $100 beside a group photo of DSPs at last year's dinner", label: "DSP Awards Dinner page" }}
          b={{ src: `${N}/dsp-excellence.jpg`, alt: "Celebrating DSP Excellence: two DSPs working together at a laptop", label: "Golf Outing page" }}
        />
        <Artifact title="Version 1 to version 2" taught="2026 took the dinner from a line item to its own ticket card. 2027 takes it from a ticket to a celebration.">
          <Island id="golf-compare" />
        </Artifact>
      </Room>

      <Room id="g-green" n={4} name="The color" title="Go with green"
        intro={<p>Advancement settled the color question early. The 2027 site runs on deep green from the nav to the footer, so returning guests and sponsors know the event at a glance.</p>}>
        <Voices items={[{ who: "Advancement", said: "Go with green, we already established a standard with previous years." }]} />
        <Pair
          a={{ src: `${N}/legacy.jpg`, alt: "A Legacy That Continues to Inspire: a tribute to Kevin Carey beside his portrait", label: "Kevin’s legacy, in its own section" }}
          b={{ src: `${N}/sponsorship-cta.jpg`, alt: "Sponsorship Opportunities: a photo of two golfers beside copy and an Explore Sponsorships button", label: "Sponsorship opportunities" }}
        />
        <Artifact title="The identity board" taught="Green was chosen in 2026 to stand for life and growth. In 2027 it became the event’s standard.">
          <Figure src={`${KC}/process-identity.jpg`} alt="Before and after of the event name, the new logo, the leaf-crop image treatment, colors, and web type" caption="Brand rollout & image treatment, 2026" />
        </Artifact>
      </Room>

      <Room id="g-site" n={5} name="The site" title="Every page, desktop and phone" how="Pick a page, switch devices, scroll inside the frame"
        intro={<p>Each hero shows the event for what it is and introduces YAI to guests who may only know it through a colleague. On a phone, the three links fold into one Get Involved menu.</p>}>
        <PageBrowser pages={PAGES} url="give.yai.org/event/2026-yai-golf-outing" />
      </Room>

      <Room id="g-baseline" n={6} name="The baseline" title="Where 2027 starts"
        intro={<p>The 2027 outing is Monday, May 3, so these are 2026’s results: the numbers the new site will be measured against. I secured all 15 sponsorships and managed logistics with the golf course and internal teams.</p>}>
        <div className="impact">
          <Tile><GoalRing raised={131} goal={125} cap="Raised Jul–Sep 2026, beating the $125K goal" /></Tile>
          <Tile>
            <Count to={6.5} prefix="+" suffix="%" dec={1} />
            <Bars rows={[{ label: "2025", w: 94, value: "$123K" }, { label: "2026", w: 100, value: "$131K", now: true }]} />
            <div className="cap">Raised, year over year</div>
          </Tile>
          <Tile><Count to={15} /><Sponsors /><div className="cap">Corporate sponsors in 2026</div></Tile>
          <Tile><span className="num">150–200</span><div className="cap">Dinner guests celebrating Direct Support Professionals, with 100 golfers on the course</div></Tile>
        </div>
      </Room>

      <Room id="g-next" n={7} name="What's next" last>
        <NextCard title="Bring the community onto the course">
          <p>After May 3, I’ll compare dinner attendance and sponsorships with 2026. Next I’d give each year’s DSP honorees a lasting page beyond the event, and look for ways the people YAI supports can take part in the day itself, not only appear in its photos.</p>
        </NextCard>
      </Room>
    </>
  );
}
