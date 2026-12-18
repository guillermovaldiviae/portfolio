"use client";

import { Bars, Count, Entrance, Goals, Island, NextCard, Room, Step, Tile, useEx } from "./kit";
import Cpc26Reel from "../demos/Cpc26Reel";
import { Cpc40Banner, Cpc26System, NavShift } from "../demos/Cpc26Parts";

/* Central Park Challenge, 2026: the 40th anniversary site. */

export default function Cpc2026Exhibit() {
  const { jump } = useEx();
  return (
    <>
      <Entrance
        eyebrow="Shipped · YAI · 2026 · UX design, website redesign"
        title="40th Central Park Challenge"
        lede="Redesigning the 40th anniversary site for New York’s largest I/DD celebration: seven campaign pages that had to read as one event, for everyone from sponsors to the people YAI supports."
        meta={[["Role", "Website lead: reviews, content, information architecture, design and HTML & CSS build; sponsorship deck"], ["Platform", "GoFundMe Pro (Classy), HTML, CSS"], ["Reviewers", "People YAI supports, MarComms, executive leadership"], ["Timeline", "2025–2026 · event on May 30, 2026"]]}
        result="$610K raised for the 40th, 98% of the goal. Registrations up 12.7% and new donor revenue up 42.6% on 2025."
        hero={<Cpc40Banner />}
      />

      <Room id="r-context" n={1} name="Context" title="New York’s largest I/DD celebration turns 40"
        intro={<>
          <p>The Central Park Challenge is YAI’s flagship event, and in 2026 it turned 40. The website is where nearly all of it begins, for corporate sponsors, first-time volunteers, fundraisers, families and the people YAI supports. With no web team, I led the redesign end to end, from the first review to launch.</p>
          <p style={{ fontSize: 15, marginTop: 14 }}><a href="#r-process" className="jump" onClick={(e) => { e.preventDefault(); jump("r-process"); }}>Skip to the nav, the redesign and the finished site →</a></p>
        </>} />

      <Room id="r-problem" n={2} name="Problem" title="A site that worked but didn’t inspire"
        intro={<p>I inherited a 2025 site with a washed-out hero, seven equal links, a wall-of-text list of accessible activities and generic boilerplate. I reviewed it with people YAI supports, MarComms and executive leadership, and each group saw it differently, but the first reaction was the same: there was simply too much information. People YAI supports found it hard to find the one thing they came for, MarComms called the pages walls of text that weren’t accessible enough, and leadership wanted sponsors to be far more visible.</p>} />

      <Room id="r-goal" n={3} name="Goal" title="One celebration, many ways in"
        intro={<p>Five things for the 40th.</p>}>
        <Goals items={[
          "Hold one look across seven separate campaign pages.",
          "Give every visitor a clear direction, based on how they want to get involved.",
          "Keep the first view calm, especially for the people YAI supports.",
          "Make sponsors more visible, starting with the presenting sponsor.",
          "Celebrate the 40th on every page.",
        ]} />
      </Room>

      <Room id="r-challenge" n={4} name="Challenge" title="Fixed blocks, seven campaigns, one date"
        intro={<p>GoFundMe Pro builds pages from fixed, modular blocks, so content stacks up section after section and every audience lands on the same long page. The event lived on seven separate campaigns, Classy’s own Register button couldn’t be changed, only what sits around it in an HTML block, my custom sections needed images the platform’s blocks couldn’t style, and there was no site builder, no web team and a date that couldn’t move: the 40th anniversary.</p>} />

      <Room id="r-process" n={5} name="Process" title="From reviews to the live build"
        intro={<p>Before designing anything, I cataloged everything the site said, cut what was repeated or outdated, and regrouped the rest by who needed it. Then I worked section by section, from lo-fi wireframes to mid-fi mockups to the live build, with one test for every decision: could the site hold a single look across every page, serve every audience, and still celebrate the 40th?</p>}>
        <div className="process">
          <Step n="5.1" title="A nav organized by how people get involved"
            intro={<p>The 2025 nav gave every option the same weight: Register and Event Details competed with Sponsorship Opportunities and Spread the Word, and regional events had no link at all. For the people YAI supports, seven equal links became three choices: Donate stays one tap away, Event Info answers “what is this?”, and Ways to Support groups fundraising, volunteering, sponsoring, regional events and spreading the word in one menu.</p>}>
            <NavShift />
          </Step>
          <Step n="5.2" title="Design elements: color, rings and crops"
            intro={<p>One look for seven campaigns, carried in custom HTML and CSS. Each color has a job, every photo sits in a circle crop with an orange, gold or sky ring nearby, and sections are short and scannable, with alt text on every image. For leadership, the presenting sponsor moved into the hero lockup, and Sponsorships became its own page.</p>}>
            <Cpc26System />
          </Step>
          <Step n="5.3" title="Working within the platform" how="Pick a photo · gallery → image address → live page"
            intro={<p>To hold one look across seven campaigns, I carried the CPC brand into custom HTML and CSS and rebuilt the nav that ties them together. The custom sections needed images the platform couldn’t style, so I turned an unlisted campaign into a shared image library that every page pulls from.</p>}>
            <Island id="cpc-gallery" />
          </Step>
        </div>
      </Room>

      <Room id="r-solution" n={6} name="Solution" title="Seven campaigns, one celebration" how="Plays on its own · hover to pause"
        intro={<p>The finished 40th anniversary site in six short scenes, rebuilt from the live page sources: the landing hero, the new nav, the activities, the Fundraise page, regional events and the presenting sponsor.</p>}>
        <Cpc26Reel />
      </Room>

      <Room id="r-impact" n={7} name="Impact" title="What the 40th moved"
        intro={<p>Results for 2026 compared with 2025. Fundraising totals are a team effort; registration and new donor giving happen on the website.</p>}>
        <div className="impact">
          <Tile>
            <Count to={42.6} prefix="+" suffix="%" dec={1} />
            <div className="cap">New donor revenue, year over year, with 25.8K landing page views</div>
          </Tile>
          <Tile>
            <Count to={4424} />
            <Bars rows={[{ label: "2025", w: 89, value: "3,924" }, { label: "2026", w: 100, value: "4,424", now: true }]} />
            <div className="cap">Registrations through the site, up 12.7%</div>
          </Tile>
          <Tile>
            <div className="lbl" style={{ color: "var(--accent)" }}>Fundraising teams</div>
            <Count to={29.6} prefix="+" suffix="%" dec={1} />
            <Bars rows={[{ label: "2025", w: 77, value: "135" }, { label: "2026", w: 100, value: "175", now: true }]} />
            <div className="cap">More teams formed to fundraise together</div>
          </Tile>
          <Tile>
            <div className="lbl" style={{ color: "var(--accent)" }}>Average team size</div>
            <Count to={31.8} prefix="+" suffix="%" dec={1} />
            <Bars rows={[{ label: "2025", w: 76, value: "10.7" }, { label: "2026", w: 100, value: "14.1", now: true }]} />
            <div className="cap">More people on each team</div>
          </Tile>
          <Tile wide>
            <div className="lbl" style={{ color: "var(--accent)" }}>Fundraising pages</div>
            <Count to={20.7} prefix="+" suffix="%" dec={1} />
            <Bars rows={[{ label: "2025", w: 83, value: "3,727" }, { label: "2026", w: 100, value: "4,498", now: true }]} />
            <div className="cap">More supporters with their own page to raise money for the event</div>
          </Tile>
          <Tile wide>
            <Count to={234} prefix="$" suffix="K" />
            <Bars rows={[{ label: "2025", w: 73, value: "$170K" }, { label: "2026", w: 100, value: "$234K", now: true }]} />
            <div className="cap">In sponsorships, up 38%, with Waymo as the first-ever presenting sponsor. I built the sponsorship deck and joined the conversations our Director of Advancement led.</div>
          </Tile>
        </div>
      </Room>

      <Room id="r-reflection" n={8} name="Reflection" last>
        <div style={{ display: "grid", gap: 16 }}>
          <NextCard title="What I learned">
            <p>Start with the content, not the layout. Cataloging and cutting what the site said did more for a calm first view than any new section, and it is what let seven campaigns read as one event.</p>
          </NextCard>
          <NextCard title="What I’d do next">
            <p>Test the site with screen-reader users and self-advocates, add page-by-page analytics to see which paths lead to registration and gifts, and turn the in-code styles into a documented template, so the next year’s site starts from a base instead of from scratch.</p>
          </NextCard>
        </div>
      </Room>
    </>
  );
}
