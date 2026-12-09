"use client";

import { useState } from "react";
import { Artifact, Bars, Cards, Count, Entrance, Figure, GoalRing, Goals, Island, NextCard, Pair, Room, Seg, Showcase, Step, Tile, Voices, useEx } from "./kit";
import CpcTemplate from "../demos/CpcTemplate";
import CpcNavMotion from "../demos/CpcNavMotion";
import { CpcContrast, CpcHub, CpcPaths } from "../demos/Cpc2027";
import { PageBrowser, type SitePage } from "../demos/Golf2027";
import { CpcHero } from "../demos/Heroes2027";
import { CpcJourney, CypWire, Glance, Morph } from "../demos/Motion2027";

const CPC = "/work/central-park-challenge";
const N = `${CPC}/2027`;
const P = `${N}/pages`;

/* ================= Artifact · 2026: what reviewers said about the 40th ================= */

const FINDINGS = [
  {
    who: "People YAI supports",
    quote: "Can there be less words? The text is too hard to read.",
    changed: "Shorter sections in plain language, and seven equal links cut down to three clear choices.",
  },
  {
    who: "MarComms",
    quote: "Right now it’s just walls of text. It’s hard to tell what’s important vs. what’s just fluff.",
    changed: "Scannable sections that put what matters first, and alt text on every image.",
  },
  {
    who: "Advancement",
    quote: "Just stick to what’s important. If the rest of the page distracts from that, take it out. Make the sponsors more visible, show this is a high-visibility opportunity, otherwise we’re just throwing money out the window.",
    changed: "The presenting sponsor in the hero lockup, and Sponsorships as its own page in the nav.",
  },
];

function Heard() {
  const [f, setF] = useState(0);
  const x = FINDINGS[f];
  return (
    <div className="heard">
      <Seg label="Reviewers" items={FINDINGS.map((r, i) => ({ id: i, label: r.who }))} value={f} onChange={setF} />
      <div className="heard-card" aria-live="polite">
        <div><div className="lbl">What they said</div><p className="said">“{x.quote}”</p></div>
        <div className="heard-arrow" aria-hidden="true">→</div>
        <div><div className="lbl" style={{ color: "var(--accent)" }}>What changed in 2026</div><p>{x.changed}</p></div>
      </div>
    </div>
  );
}

const LENSES = [
  { who: "Senior leadership", what: "Mission, reach, and why giving matters now" },
  { who: "Advancement", what: "Revenue, sponsor recognition, cost" },
  { who: "Communications", what: "Advocacy, tone, design, privacy" },
  { who: "People YAI supports", what: "Accessibility, readability, respect" },
];

const PAGES: SitePage[] = [
  { id: "landing", label: "Landing", desktop: `${P}/landing-desktop.jpg`, mobile: `${P}/landing-mobile.jpg`, alt: "The 2027 Central Park Challenge landing page: photo mosaic hero, event details, fundraising progress, Choose your path, Fundraise. Advocate. Celebrate., top fundraisers, sponsors, and location" },
  { id: "event", label: "Event Day", desktop: `${P}/event-day-desktop.jpg`, mobile: `${P}/event-day-mobile.jpg`, alt: "Event Day page: schedule, activities for all abilities, performances, the advocacy award, and FAQs" },
  { id: "fundraise", label: "Fundraise", desktop: `${P}/fundraise-desktop.jpg`, mobile: `${P}/fundraise-mobile.jpg`, alt: "Fundraise page: getting started, your support in action, tips and resources, and FAQs" },
  { id: "volunteer", label: "Volunteer", desktop: `${P}/volunteer-desktop.jpg`, mobile: `${P}/volunteer-mobile.jpg`, alt: "Volunteer page: volunteer roles with a photo collage, donate your talent, and FAQs" },
  { id: "sponsor", label: "Sponsorships", desktop: `${P}/sponsorships-desktop.jpg`, mobile: `${P}/sponsorships-mobile.jpg`, alt: "Sponsorships page: the Waymo presenting sponsor story and a call to view sponsorship opportunities" },
  { id: "share", label: "Share CPC", desktop: `${P}/share-desktop.jpg`, mobile: `${P}/share-mobile.jpg`, alt: "Share CPC page: ways to spread the word, a 30-second pitch to copy, and a link to YAI's social channels" },
];

/* ================= The exhibit ================= */

export default function CpcExhibit() {
  const { jump } = useEx();
  return (
    <>
      <Entrance
        eyebrow="Shipped · YAI · 2025–2027 · UX design, website redesign"
        title="Central Park Challenge"
        lede="Redesigning the site for New York's largest I/DD celebration around one question: how do you welcome thousands of people who come for different reasons, without sending them all through the same door?"
        meta={[["Role", "UX lead: user research, information architecture, UX/UI design, HTML & CSS build"], ["Tools", "GoFundMe Pro (Classy), HTML, CSS, FormAssembly, Microsoft Forms"], ["Methods", "Stakeholder reviews, accessibility reviews with people YAI supports, wireframing, iteration"], ["Timeline", "2026 redesign for the 40th · 2027 redesign for May 22, 2027"]]}
        result="2026: $610K raised (98% of goal), new donor revenue up 42.6%, registrations up 12.7%. 2027: one registration became four paths."
        cover={{ src: `${N}/landing-hero.jpg`, alt: "The 2027 Central Park Challenge landing page: a mosaic of photos from the event around a navy title card, a one-sentence introduction, and the date, time and location" }}
        hero={<CpcHero />}
      />

      <Showcase label="2027 at a glance" title="Six pages, one event"
        intro={<p>The 2027 site, page by page, on desktop and then on a phone. Hover to pause.</p>}>
        <Glance site="Central Park Challenge" pages={PAGES.map((p) => ({ label: p.label, desktop: p.desktop, mobile: p.mobile }))} />
      </Showcase>

      <Room id="r-context" n={1} name="Context" title="New York’s largest I/DD celebration, two years running"
        intro={<>
          <p>The Central Park Challenge is YAI’s flagship event: thousands of walkers, families, volunteers, sponsors and people with intellectual and developmental disabilities (I/DD) in Central Park each spring. The website is where nearly all of it starts.</p>
          <p>I led the 2026 redesign for the event’s 40th anniversary, then the 2027 redesign, from research to the live build in GoFundMe Pro (Classy). For 2027 I reviewed the designs with four groups and kept a diary of what each one said.</p>
          <p style={{ fontSize: 15, marginTop: 14 }}><a href="#r-impact" className="jump" onClick={(e) => { e.preventDefault(); jump("r-impact"); }}>Skip to the impact →</a></p>
        </>}>
        <Cards items={LENSES.map((l) => ({ label: l.who, text: l.what }))} />
        <Artifact title="What reviewers said about the 2026 site" taught="“Too much to read” was the first lesson. It came back in 2027, this time in the fundraising copy.">
          <Heard />
        </Artifact>
      </Room>

      <Room id="r-problem" n={2} name="Problem" title="One door for everyone" how="Flip between one door and four paths"
        intro={<>
          <p>Every past site had one way to register: Classy’s native Register button. It creates a public fundraising page for every person, however they’re taking part.</p>
          <p>That meant children with public pages, volunteers registering twice, and no way to tell who came to fundraise, who came to celebrate, and who came to work.</p>
        </>}>
        <Voices items={[
          { who: "Communications", said: "Unless people register as fundraisers, ideally they wouldn’t then have a fundraising page." },
          { who: "Communications, as a parent", said: "Probably people who register their minor children don’t want a fundraising page with their names on the internet.", note: "She signed her own kids up for the Junior Races and found public pages under their names." },
        ]} />
        <CpcPaths />
      </Room>

      <Room id="r-goal" n={3} name="Goal" title="Let everyone take part on their own terms"
        intro={<p>Out of the research, success for 2027 came down to six things.</p>}>
        <Goals items={[
          "Register every person the way they’re taking part, and give public fundraising pages only to people who choose to fundraise.",
          "Count people YAI supports, volunteers and Junior Racers separately, so the team knows who came.",
          "Collect as little information about children as possible.",
          "End double registrations, and the extra t-shirts they cost.",
          "Keep fundraising at the center without making the site feel like a pitch.",
          "Make every page easy to read for people with I/DD.",
        ]} />
      </Room>

      <Room id="r-challenge" n={4} name="Challenge" title="A fixed platform and four sets of priorities"
        intro={<p>The constraints shaped every decision as much as the research did.</p>}>
        <Cards items={[
          { label: "The platform", text: "Classy builds pages from fixed blocks. Its Register button always creates a fundraising page, and I couldn’t change that." },
          { label: "Seven campaigns", text: "The event lives on separate campaign pages that have to read as one site." },
          { label: "Competing asks", text: "Advancement wanted fundraising first. Leadership wanted people to join however they’re comfortable. Comms and people YAI supports wanted less copy." },
          { label: "No web team", text: "I owned research, design and build, against an event date that couldn’t move." },
        ]} />
        <Artifact title="The platform X-ray" taught="What Classy provides and what I built in its HTML block. The Register button is one of Classy’s blocks: I could only change what sits around it.">
          <div className="island"><CpcTemplate /></div>
        </Artifact>
      </Room>

      <Room id="r-process" n={5} name="Process" title="Six steps from diary to live site"
        intro={<p>Each step started from a note in the research diary. One idea was scrapped along the way.</p>}>
        <div className="process">
          <Step n="5.1" title="A register hub, and why it lost" how="Compare the hub with what shipped"
            intro={<>
              <p>My first answer was a Register link in the nav that opened a hub page explaining every way to sign up. It was clean, and it answered questions earlier designs had left open.</p>
              <p>But it added a click before anyone could register, and it competed with Classy’s own Register button on the page. People bounced between the two, so I scrapped it.</p>
            </>}>
            <CpcHub />
          </Step>

          <Step n="5.2" title="Four paths, each with the right tool"
            intro={<p>The shipped design keeps Classy’s Register for walkers and fundraisers, and gives everyone else their own path in a “Choose your path” section right below it. People YAI supports and volunteers register through FormAssembly. Junior Races use Microsoft Forms, enough to count medals for the day while collecting the least about children. Walkers get the t-shirt when they raise or donate $20 or more.</p>}>
            <Morph wire={<CypWire />} ratio="1600 / 930" from="Wireframe" to="2027 live" src={`${N}/choose-your-path.jpg`} alt="Choose your path: cards for People We Support, Volunteer and Junior Races, each with its own button, above a note sending walkers and fundraisers to the Register button and explaining the $20 t-shirt" />
            <CpcJourney />
          </Step>

          <Step n="5.3" title="Seven campaigns, one navigation"
            intro={<p>The nav turns the separate campaign pages into one site. Donate stays one tap away, Event Day holds the logistics, and Get Involved opens Fundraise, Volunteer, Sponsorships and Share CPC. On a phone, Event Day folds into the menu and Get Involved becomes Explore. The Sponsorships page is built for recognition, because that is what sponsors pay for.</p>}>
            <div className="island"><CpcNavMotion /></div>
            <Voices items={[
              { who: "Senior Director of Advancement", said: "They sponsor for recognition, so make sure their logo is visible.", note: "And on the landing page: “highlight Waymo, they are our main guys.”" },
            ]} />
            <Pair
              a={{ src: `${N}/sponsorship-waymo.jpg`, alt: "Sponsorships page: Innovation Meets Inclusion, the story of Waymo's partnership with YAI, beside photos of a Waymo vehicle at the event", label: "Sponsorships page" }}
              b={{ src: `${N}/sponsors-waymo.jpg`, alt: "Thank You to Our Sponsors on the landing page, with Waymo as presenting sponsor", label: "Landing page" }}
            />
            <Artifact title="The 2025 to 2026 nav" taught="Grouping links by why people come was the 2026 move. 2027 keeps it and adds the phone menu.">
              <Island id="cpc-sitemap" />
            </Artifact>
          </Step>

          <Step n="5.4" title="A fundraiser that doesn’t feel like one"
            intro={<>
              <p>Advancement saw the old “More ways to get involved” block as prime space to push fundraising. Senior leadership wanted people to take part however they’re comfortable, with the people YAI supports behind the message and enough urgency to show why the money matters. Comms found the over-explained figures arbitrary, and people we support found the language patronizing.</p>
              <p>The answer is a short block, “Fundraise. Advocate. Celebrate.”, that frames fundraising as showing New York that people with I/DD belong. The details moved to the Fundraise page, where the numbers say what the money does.</p>
            </>}>
            <Voices vs items={[
              { who: "Advancement", said: "Main line, it is a fundraiser.", tone: "push" },
              { who: "Senior leadership", said: "We should encourage people to get involved however they feel comfortable.", note: "With urgency: “feel good” content will not cut it in this economy." },
              { who: "Communications", said: "Not that I’m questioning data, but it feels arbitrary, not helpful." },
              { who: "People YAI supports", said: "It feels kind of patronizing." },
            ]} />
            <Pair
              a={{ src: `${N}/fundraise-advocate.jpg`, alt: "Fundraise. Advocate. Celebrate.: a sizzle reel beside two sentences on why fundraising matters, a How fundraising works button, and cards to explore Event Day, Sponsorships and Share CPC", label: "Landing: the short why" }}
              b={{ src: `${N}/fundraise-impact.jpg`, alt: "Your Support in Action on the Fundraise page: 230+ students in specialized education, 17,950+ people given information and referral services, 2,225+ Direct Support Professionals employed, 800+ residents of supported housing", label: "Fundraise page: what the money does" }}
            />
          </Step>

          <Step n="5.5" title="Make it a party, keep it readable"
            intro={<p>Social media’s verdict on an early Event Day page shaped which photos I picked and how much color each page uses. I pulled 2026 event photos into the image library I built the year before, retired the 2026 ring crop for rounded, overlapping photos, and fixed a contrast problem a person we support caught in the early designs.</p>}>
            <Voices items={[
              { who: "Social media", said: "It’s clean but make it more fun. I mean it’s supposed to be a party, no?" },
              { who: "People YAI supports", said: "The white words on the sky blue are hard to read." },
            ]} />
            <Pair
              a={{ src: `${CPC}/redesign/activities-2026.jpg`, alt: "2026 accessible activities section with photos in a ring collage", label: "2026 · ring crop" }}
              b={{ src: `${N}/volunteer-roles.jpg`, alt: "2027 Volunteer Roles section with a collage of rounded photos above a grid of volunteer roles", label: "2027 · rounded, overlapping photos" }}
            />
            <CpcContrast />
            <Artifact title="The shared image library" taught="Built in 2026 to work around the platform. In 2027 it’s how every page gets its photos.">
              <Island id="cpc-gallery" />
            </Artifact>
            <Artifact title="The 2026 redesign, section by section" taught="Lo-fi to hi-fi for the 40th, including the ring crop 2027 moved away from.">
              <Island id="cpc-redesign" />
            </Artifact>
          </Step>

          <Step n="5.6" title="Every page, desktop and phone" how="Pick a page, switch devices, scroll inside the frame"
            intro={<p>Every hero does the same two jobs: show the event for what it is, and introduce YAI to anyone who has never heard of it.</p>}>
            <PageBrowser pages={PAGES} url="give.yai.org/event/2027-yai-central-park-challenge" />
          </Step>
        </div>
      </Room>

      <Room id="r-impact" n={6} name="Impact" title="What the redesigns moved"
        intro={<p>Results from the 2026 site for the 40th anniversary, compared with 2025. Fundraising totals are a team effort; new donor revenue and page views come from the website. The 2027 site launches for May 22, 2027, and for the first time it will count registrations by path.</p>}>
        <div className="impact">
          <Tile><GoalRing raised={610} goal={625} cap="Raised in 2026 toward the $625K goal for the 40th, up 7.6% from $567K" /></Tile>
          <Tile>
            <Count to={42.6} prefix="+" suffix="%" dec={1} />
            <div className="cap">New donor revenue, year over year, after the website redesign</div>
          </Tile>
          <Tile>
            <Count to={4424} />
            <Bars rows={[{ label: "2025", w: 89, value: "3,924" }, { label: "2026", w: 100, value: "4,424", now: true }]} />
            <div className="cap">Registrations, up 12.7%</div>
          </Tile>
          <Tile>
            <Count to={234} prefix="$" suffix="K" />
            <Bars rows={[{ label: "2025", w: 73, value: "$170K" }, { label: "2026", w: 100, value: "$234K", now: true }]} />
            <div className="cap">In sponsorships, up 38%, with Waymo as the first-ever presenting sponsor</div>
          </Tile>
          <Tile wide>
            <div className="cpc-pair">
              <Count to={25.8} suffix="K" dec={1} />
              <div className="cap" style={{ alignSelf: "end" }}>Landing page views in 2026</div>
            </div>
          </Tile>
        </div>
      </Room>

      <Room id="r-reflection" n={7} name="Reflection" last>
        <div style={{ display: "grid", gap: 16 }}>
          <NextCard title="What I learned">
            <p>Put choices where people already decide. The register hub was tidy, but it moved the decision one page away from the button people were already looking at.</p>
            <p>Most stakeholder notes pulled against each other. The best answers satisfied two at once: a short “why” on the landing page for leadership and Comms, with the numbers Advancement wanted one click deeper.</p>
          </NextCard>
          <NextCard title="What’s next">
            <p>After May 22, I’ll compare registrations by path with 2026, check how many people YAI supports came, and see whether double registrations and t-shirt costs went down. Then I’d test the paths with screen-reader users and self-advocates before the 2028 site.</p>
          </NextCard>
        </div>
      </Room>
    </>
  );
}
