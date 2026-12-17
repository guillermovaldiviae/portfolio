"use client";

import { Bars, Count, Entrance, Goals, NextCard, Room, Step, Tile, useEx } from "./kit";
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

      <Room id="r-problem" n={2} name="Problem" title="A confusing way in, with data consequences"
        intro={<p>Registration was confusing, and that confusion followed us into the data: we didn’t truly know where and how people took part. Volunteers and participants were already split, but there was room to grow. Everyone went through Classy’s one Register button, which gave every person a public fundraising page, and its built-in form was overloaded, asking the same questions more than once.</p>} />

      <Room id="r-goal" n={3} name="Goal" title="Let everyone take part on their own terms"
        intro={<p>Six goals for the redesign.</p>}>
        <Goals palette={["c0", "c2", "c4"]} items={[
          "Know where and how each person takes part, with clearer categories than volunteers and participants.",
          "Ask each question once, and only what each group needs.",
          "Give public fundraising pages only to people who choose to fundraise, and collect as little as possible about children.",
          "Cut attendance logistics costs, like double registrations and the extra t-shirts they cost.",
          "Keep fundraising central without making the site feel like a pitch.",
          "Make every page inclusive, easy to read for people with I/DD, and compliant.",
        ]} />
      </Room>

      <Room id="r-challenge" n={4} name="Challenge" title="A fixed platform and many voices"
        intro={<p>Classy (GoFundMe Pro) limited me to markup in HTML and styling in CSS, each in its own custom code box, around fixed page blocks and a Register button that always creates a fundraising page. The event lives on seven separate campaign pages that had to read as one site. And as a nonprofit in the I/DD space, inclusivity and compliance weren’t extras: every word about fundraising, waivers and accessibility had to hold up to review.</p>} />

      <Room id="r-process" n={5} name="Process" title="Choose your path, then make it a party"
        intro={<p>The biggest change was a way in for every kind of guest, right on the landing page. Around it, a look that matches the day, and language checked by the people responsible for it.</p>}>
        <div className="process">
          <Step n="5.1" title="Choose your path"
            intro={<>
              <p>“Choose your path” started as a separate registration hub: its own microsite, with a link in the navigation bar. Building it, I realized it could be condensed and put on the landing page, so it became one of the first things you see after a short explanation of the event.</p>
              <p>From there, each guest picks the option that fits who they are. Walkers and fundraisers use GoFundMe Pro’s native registration; people YAI supports, volunteers and Junior Racers get short forms that collect only what each group needs. That segmentation tells YAI who is coming and how, and should cut the logistics costs tied to attendance.</p>
            </>}>
            <CpcPathMap />
          </Step>

          <Step n="5.2" title="Make it a party, keep it readable"
            intro={<p>An early Event Day page was clean but not fun enough for what is, after all, a party. I retired the old ring crop for rounded, overlapping photos, used more of them, and fixed a contrast problem a person YAI supports caught: white text on sky blue.</p>}>
            <CpcParty />
          </Step>

          <Step n="5.3" title="Words checked by compliance and legal"
            intro={<p>Fundraising language runs through the whole site, and for a nonprofit that language carries weight. I went through several rounds of review with YAI’s in-house compliance and legal teams to sharpen the crucial information, like the event waivers and the ADA statements. The fundraising ask itself became one short block, “Fundraise. Advocate. Celebrate.”, with the details one click away.</p>} />
        </div>
      </Room>

      <Room id="r-solution" n={6} name="Solution" title="Seven campaigns, one site" how="Watch the tour · hover to pause"
        intro={<p>One navigation turns the separate campaign pages into one site, with Event Day in the bar and Get Involved opening the ways to take part. On phones everything folds into Explore. Sponsorships became a page about the partners, because recognition is what they pay for.</p>}>
        <CpcTour />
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
            <p>An event this size is always a cross-department effort. The many voices, often conflicting, can feel constraining at first, but you learn to find a balance between teams. “Too many cooks in the kitchen” didn’t hold true here: nothing was made in a bubble, and every question and criticism made the final site better.</p>
          </NextCard>
          <NextCard title="What I’d do differently">
            <p>Put contrast and motion in the site’s navigation and flow on the list of design decisions from the start, instead of fixing them along the way. After the event, I’ll compare registrations by path with last year and see whether double registrations and attendance costs went down.</p>
          </NextCard>
        </div>
      </Room>
    </>
  );
}
