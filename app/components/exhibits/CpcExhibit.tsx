"use client";

import { Artifact, Bars, Count, Entrance, Goals, Island, NextCard, Room, Step, Tile, useEx } from "./kit";
import CpcTemplate from "../demos/CpcTemplate";
import { CpcHero } from "../demos/Heroes2027";
import { CpcParty, CpcPathMap } from "../demos/Recreated2027";
import { CpcTour } from "../demos/Tour2027";

const CPC = "/work/central-park-challenge";
const N = `${CPC}/2027`;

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

      <Room id="r-context" n={1} name="Context" title="New York’s largest I/DD celebration"
        intro={<>
          <p>The Central Park Challenge is YAI’s flagship event: thousands of walkers, families, volunteers, sponsors and people with intellectual and developmental disabilities (I/DD) in Central Park each spring. I led the redesigns for its 40th anniversary and for 2027, from research with leadership, Advancement, Communications and people YAI supports to the live build in GoFundMe Pro (Classy).</p>
          <p style={{ fontSize: 15, marginTop: 14 }}><a href="#r-process" className="jump" onClick={(e) => { e.preventDefault(); jump("r-process"); }}>Skip to the paths and the rebuilt sections →</a></p>
        </>} />

      <Room id="r-problem" n={2} name="Problem" title="One door for everyone"
        intro={<p>Every past site had one way to register: Classy’s Register button, which creates a public fundraising page for every person, however they’re taking part. Children got public pages, volunteers registered twice, and nobody could tell who came to fundraise, celebrate or work. Reviewers also found the pages too wordy to read.</p>} />

      <Room id="r-goal" n={3} name="Goal" title="Let everyone take part on their own terms"
        intro={<p>Six goals came out of the reviews.</p>}>
        <Goals palette={["c0", "c2", "c4"]} items={[
          "Give public fundraising pages only to people who choose to fundraise.",
          "Count people YAI supports, volunteers and Junior Racers separately.",
          "Collect as little information about children as possible.",
          "End double registrations, and the extra t-shirts they cost.",
          "Keep fundraising central without making the site feel like a pitch.",
          "Make every page easy to read for people with I/DD.",
        ]} />
      </Room>

      <Room id="r-challenge" n={4} name="Challenge" title="A fixed platform and four sets of priorities"
        intro={<p>Classy builds pages from fixed blocks, and its Register button always creates a fundraising page. The event lives on seven separate campaign pages that had to read as one site. Advancement wanted fundraising first while leadership wanted people to join however they’re comfortable, and with no web team, I owned research, design and build against an event date that couldn’t move.</p>} />

      <Room id="r-process" n={5} name="Process" title="Four paths, and a site that feels like a party"
        intro={<p>The two biggest changes: a way in for every kind of guest, and a look that matches the day.</p>}>
        <div className="process">
          <Step n="5.1" title="Four paths, each with the right tool"
            intro={<p>Classy’s Register stays for walkers and fundraisers. Everyone else gets their own path in “Choose your path,” right below it: FormAssembly for people YAI supports and for volunteers, and Microsoft Forms for Junior Races, which counts medals while collecting the least about children. A Register hub in the nav was cleaner, but it added a click and competed with Classy’s own button, so the paths moved onto the landing page.</p>}>
            <CpcPathMap />
            <Artifact title="The platform X-ray" taught="What Classy provides and what I built in its HTML block. The Register button is Classy’s: I could only change what sits around it.">
              <div className="island"><CpcTemplate /></div>
            </Artifact>
          </Step>

          <Step n="5.2" title="Make it a party, keep it readable"
            intro={<p>An early Event Day page was clean but not fun enough for what is, after all, a party. I retired the 2026 ring crop for rounded, overlapping photos, used more of them, and fixed a contrast problem a person YAI supports caught: white text on sky blue.</p>}>
            <CpcParty />
            <Artifact title="The shared image library" taught="Built in 2026 to work around the platform. In 2027 it’s how every page gets its photos.">
              <Island id="cpc-gallery" />
            </Artifact>
          </Step>

          <Step n="5.3" title="A fundraiser that doesn’t feel like one"
            intro={<p>Advancement wanted the landing page to push fundraising, leadership wanted people to join however they’re comfortable, and Comms found the old fundraising figures over-explained. The answer is one short block, “Fundraise. Advocate. Celebrate.”, framing fundraising as showing New York that people with I/DD belong, with the details one click away on the Fundraise page.</p>} />
        </div>
      </Room>

      <Room id="r-solution" n={6} name="Solution" title="Seven campaigns, one site" how="Watch the tour · hover to pause"
        intro={<p>One navigation turns the separate campaign pages into one site, with Event Day in the bar and Get Involved opening the ways to take part. On phones everything folds into Explore. Sponsorships became a page about the partners, because recognition is what they pay for.</p>}>
        <CpcTour />
        <Artifact title="The 2025 to 2026 nav" taught="Grouping links by why people come was the 2026 move. 2027 keeps it and adds the phone menu.">
          <Island id="cpc-sitemap" />
        </Artifact>
      </Room>

      <Room id="r-impact" n={7} name="Impact" title="What the site moved"
        intro={<p>Results from the 2026 site, compared with 2025: the two numbers that happen on the website itself. The 2027 site will be the first to count registrations by path.</p>}>
        <div className="impact">
          <Tile>
            <Count to={42.6} prefix="+" suffix="%" dec={1} />
            <div className="cap">New donor revenue, year over year, after the website redesign, with 25.8K landing page views in 2026</div>
          </Tile>
          <Tile>
            <Count to={4424} />
            <Bars rows={[{ label: "2025", w: 89, value: "3,924" }, { label: "2026", w: 100, value: "4,424", now: true }]} />
            <div className="cap">Registrations through the site, up 12.7%</div>
          </Tile>
        </div>
      </Room>

      <Room id="r-reflection" n={8} name="Reflection" last>
        <div style={{ display: "grid", gap: 16 }}>
          <NextCard title="What I learned">
            <p>Put choices where people already decide. The register hub was tidy, but it moved the decision one page away from the button people were already looking at.</p>
          </NextCard>
          <NextCard title="What’s next">
            <p>After May 22, I’ll compare registrations by path with 2026, check how many people YAI supports came, and see whether double registrations and t-shirt costs went down. Then I’d test the paths with screen-reader users and self-advocates before the 2028 site.</p>
          </NextCard>
        </div>
      </Room>
    </>
  );
}
