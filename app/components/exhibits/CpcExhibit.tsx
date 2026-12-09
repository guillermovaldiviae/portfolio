"use client";

import { useState } from "react";
import { Artifact, Bars, Count, Entrance, Figure, GoalRing, Island, NextCard, Pair, Room, Seg, Tile, Voices, useEx } from "./kit";
import CpcTemplate from "../demos/CpcTemplate";
import CpcNavMotion from "../demos/CpcNavMotion";
import { CpcContrast, CpcHub, CpcPaths } from "../demos/Cpc2027";
import { PageBrowser, type SitePage } from "../demos/Golf2027";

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
        eyebrow="Shipped · YAI · 2025–2027 · Website redesign"
        title="Central Park Challenge"
        lede="Redesigning the site for New York's largest I/DD celebration around one question: how do you welcome thousands of people who come for different reasons, without sending them all through the same door?"
        meta={[["Role", "Website lead: research, IA, design & build"], ["Tools", "GoFundMe Pro (Classy), custom HTML & CSS, FormAssembly, Microsoft Forms"], ["Reviewers", "Senior leadership, Advancement, Communications, people YAI supports"], ["Event", "Saturday, May 22, 2027 · Central Park"]]}
        cover={{ src: `${N}/landing-hero.jpg`, alt: "The 2027 Central Park Challenge landing page: a mosaic of photos from the event around a navy title card, a one-sentence introduction, and the date, time and location" }}
      />

      <Room id="r-research" n={1} name="The research" title="Four lenses on one site"
        intro={<>
          <p>The 2026 redesign for the 40th anniversary gave the site a structure that worked. For 2027 I went back to the same kinds of reviewers, each looking at the site through a different lens, and kept a diary of what they said.</p>
          <p>Their notes rarely agreed. Most of the decisions below came from finding the version that answered two of them at once.</p>
          <p style={{ fontSize: 15, marginTop: 14 }}><a href="#r-baseline" className="jump" onClick={(e) => { e.preventDefault(); jump("r-baseline"); }}>Jump to where 2027 starts from →</a></p>
        </>}>
        <div className="hub-notes">
          {LENSES.map((l) => <div key={l.who}><div className="lbl">{l.who}</div><p>{l.what}</p></div>)}
        </div>
        <Artifact title="What reviewers said about the 2026 site" taught="“Too much to read” was the first lesson. It came back in 2027, this time in the fundraising copy.">
          <Heard />
        </Artifact>
      </Room>

      <Room id="r-door" n={2} name="The problem" title="One door for everyone" how="Flip between one door and four paths"
        intro={<>
          <p>Every past site had one way to register: Classy’s native Register button. It creates a public fundraising page for every person, however they’re taking part.</p>
          <p>That meant children with public pages, volunteers registering twice, and no way to tell who came to fundraise, who came to celebrate, and who came to work.</p>
        </>}>
        <Voices items={[
          { who: "Communications", said: "Unless people register as fundraisers, ideally they wouldn’t then have a fundraising page." },
          { who: "Communications, as a parent", said: "Probably people who register their minor children don’t want a fundraising page with their names on the internet.", note: "She signed her own kids up for the Junior Races and found public pages under their names." },
        ]} />
        <CpcPaths />
        <Artifact title="The platform X-ray" taught="Classy builds every page from fixed blocks. The Register button is one of them: I couldn’t change what it does, only what sits around it.">
          <div className="island"><CpcTemplate /></div>
        </Artifact>
      </Room>

      <Room id="r-hub" n={3} name="The scrapped idea" title="A register hub, and why it lost" how="Compare the hub with what shipped"
        intro={<>
          <p>My first answer was a Register link in the nav that opened a hub page explaining every way to sign up. It was clean, and it answered questions earlier designs had left open.</p>
          <p>But it added a click before anyone could register, and it competed with Classy’s own Register button on the page. People bounced between the two. Scrapping it taught me the paths had to sit where people already decide.</p>
        </>}>
        <CpcHub />
      </Room>

      <Room id="r-paths" n={4} name="The solution" title="Four paths, each with the right tool"
        intro={<>
          <p>The shipped design keeps Classy’s Register for walkers and fundraisers, and gives everyone else their own path in a “Choose your path” section right below it.</p>
          <p>Each path uses the tool that fits the information it needs. People YAI supports and volunteers register through FormAssembly. Junior Races use Microsoft Forms, which is enough to count medals for the day and collects the least about children. Clear paths also mean nobody registers twice. That matters for cost: walkers now get the t-shirt when they raise or donate $20 or more.</p>
        </>}>
        <Figure src={`${N}/choose-your-path.jpg`} alt="Choose your path: cards for People We Support, Volunteer and Junior Races, each with its own button, above a note sending walkers and fundraisers to the Register button and explaining the $20 t-shirt" caption="Choose your path, on the landing page" />
      </Room>

      <Room id="r-nav" n={5} name="The structure" title="Seven microsites, one nav"
        intro={<>
          <p>The event runs on separate Classy campaign pages, so the nav is what turns them into one site. The logo goes home. Donate stays one tap away. Event Day holds the logistics. Get Involved opens Fundraise, Volunteer, Sponsorships and Share CPC.</p>
          <p>On a phone, Event Day folds into the menu and Get Involved becomes Explore, so every page sits in one place next to Donate.</p>
        </>}>
        <div className="island"><CpcNavMotion /></div>
        <Voices items={[
          { who: "Senior Director of Advancement", said: "They sponsor for recognition, so make sure their logo is visible.", note: "And on the landing page: “highlight Waymo, they are our main guys.” Sponsorships became a page about the partner, not the packages." },
        ]} />
        <Pair
          a={{ src: `${N}/sponsorship-waymo.jpg`, alt: "Sponsorships page: Innovation Meets Inclusion, the story of Waymo's partnership with YAI, beside photos of a Waymo vehicle at the event", label: "Sponsorships page" }}
          b={{ src: `${N}/sponsors-waymo.jpg`, alt: "Thank You to Our Sponsors on the landing page, with Waymo as presenting sponsor", label: "Landing page" }}
        />
        <Artifact title="The 2025 to 2026 nav" taught="Grouping links by why people come was the 2026 move. 2027 keeps it and adds the phone menu.">
          <Island id="cpc-sitemap" />
        </Artifact>
      </Room>

      <Room id="r-message" n={6} name="The message" title="A fundraiser that doesn’t feel like one"
        intro={<>
          <p>This was the hardest balance. Advancement saw the old “More ways to get involved” block as prime space to push fundraising. Senior leadership wanted people to take part however they’re comfortable, with the people YAI supports behind the message, and enough urgency to show why the money matters.</p>
          <p>The copy itself was part of the problem. Comms found the over-explained fundraising figures arbitrary, and people we support found the language patronizing.</p>
        </>}>
        <Voices vs items={[
          { who: "Advancement", said: "Main line, it is a fundraiser.", tone: "push" },
          { who: "Senior leadership", said: "We should encourage people to get involved however they feel comfortable.", note: "With urgency: “feel good” content will not cut it in this economy." },
          { who: "Communications", said: "Not that I’m questioning data, but it feels arbitrary, not helpful." },
          { who: "People YAI supports", said: "It feels kind of patronizing." },
        ]} />
        <p className="wall-p">The answer is a short block, “Fundraise. Advocate. Celebrate.” It frames fundraising as showing New York that people with I/DD belong in every community, and sends anyone who wants the details to the Fundraise page. There, the numbers say what the money does.</p>
        <Pair
          a={{ src: `${N}/fundraise-advocate.jpg`, alt: "Fundraise. Advocate. Celebrate.: a sizzle reel beside two sentences on why fundraising matters, a How fundraising works button, and cards to explore Event Day, Sponsorships and Share CPC", label: "Landing: the short why" }}
          b={{ src: `${N}/fundraise-impact.jpg`, alt: "Your Support in Action on the Fundraise page: 230+ students in specialized education, 17,950+ people given information and referral services, 2,225+ Direct Support Professionals employed, 800+ residents of supported housing", label: "Fundraise page: what the money does" }}
        />
      </Room>

      <Room id="r-look" n={7} name="The look" title="Make it a party, keep it readable"
        intro={<>
          <p>Social media’s verdict on an early Event Day page shaped which photos I picked, where they sit, and how much color each page uses. Designing the Volunteer and Fundraise pages showed the site needed far more photos, so I pulled 2026 event photos from Comms’ shared files into the image library I built the year before.</p>
          <p>I also retired the 2026 ring crop for rounded photos that overlap in pairs, and fixed a contrast problem a person we support caught in the early designs.</p>
        </>}>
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
      </Room>

      <Room id="r-site" n={8} name="The site" title="Every page, desktop and phone" how="Pick a page, switch devices, scroll inside the frame"
        intro={<p>Every hero does the same two jobs: show the event for what it is, and introduce YAI to anyone who has never heard of it. Photos of real moments, one plain sentence, and the date, time and place.</p>}>
        <PageBrowser pages={PAGES} url="give.yai.org/event/2027-yai-central-park-challenge" />
      </Room>

      <Room id="r-baseline" n={9} name="The baseline" title="Where 2027 starts"
        intro={<p>The 2027 event is Saturday, May 22, so these are the 40th anniversary’s results from 2026: the numbers the new site will be measured against. New this year, the site can also count registrations by path.</p>}>
        <div className="impact">
          <Tile><GoalRing raised={610} goal={625} cap="Raised in 2026 toward the $625K goal for the 40th" /></Tile>
          <Tile>
            <Count to={7.6} prefix="+" suffix="%" dec={1} />
            <Bars rows={[{ label: "2025", w: 93, value: "$567K" }, { label: "2026", w: 100, value: "$610K", now: true }]} />
            <div className="cap">Raised, year over year</div>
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
        </div>
      </Room>

      <Room id="r-next" n={10} name="What's next" last>
        <NextCard title="Measure the paths, then test with the people they’re for">
          <p>After May 22, I’ll compare registrations by path with 2026, check how many people YAI supports came, and see whether double registrations and t-shirt costs went down. Then I’d test the paths with screen-reader users and self-advocates before the 2028 site.</p>
        </NextCard>
      </Room>
    </>
  );
}
