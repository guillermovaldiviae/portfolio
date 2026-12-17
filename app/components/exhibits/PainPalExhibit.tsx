"use client";

import { Artifact, Entrance, Figure, Goals, Island, NextCard, Room, Step, useEx } from "./kit";
import { PainPalHero } from "../demos/Heroes2027";
import { LiveMascot } from "../demos/PainPalPrototype";

const PP = "/work/painpal";

export default function PainPalExhibit() {
  const { jump } = useEx();
  return (
    <>
      <Entrance
        eyebrow="Concept · Academic team project · Mobile app UX/UI"
        title="PainPal"
        lede="Turning the day-to-day work of managing chronic pain into something simple, insightful, and easier to share with a doctor."
        meta={[["Role", "Pain tracking & personalized insights: low-fi prototypes, final UI"], ["Type", "Academic team project"], ["Methods", "Literature review, personas, Crazy 8s, think-aloud usability testing, GP review"], ["Platform", "iOS mobile app"]]}
        result="A tested prototype for tracking pain, spotting triggers and sharing records with a doctor. A GP reviewer saw potential for earlier intervention."
        cover={{ src: `${PP}/hero-screens.jpg`, alt: "Five PainPal screens: body map, pain diary, home dashboard, describe your pain, and chats" }}
        hero={<PainPalHero />}
      />

      <Room id="r-context" n={1} name="Context" title="One in five people live with chronic pain"
        intro={<>
          <p>Chronic pain affects roughly one in five people worldwide. Apps exist to help, but they’re often expensive and vary widely. Our team set out to design one that turns managing pain into a manageable routine. My part was pain tracking and personalized insights: the low-fidelity prototypes and the final UI.</p>
          <p style={{ fontSize: 15, marginTop: 14 }}><a href="#r-process" className="jump" onClick={(e) => { e.preventDefault(); jump("r-process"); }}>Skip to the wireframes and the prototype →</a></p>
        </>} />

      <Room id="r-problem" n={2} name="Problem" title="Every extra tap is a cost"
        intro={<p>People living with chronic pain are often tired, hurting and short on patience. Logging has to be fast enough to do in the moment, and the logs have to turn into something useful: patterns, triggers, and a record a doctor can use.</p>} />

      <Room id="r-goal" n={3} name="Goal" title="Three requirements"
        intro={<p>From medical journals, case studies and patient forums, we set three requirements.</p>}>
        <Goals items={[
          "A simple, accessible design with intuitive navigation.",
          "Personalized tracking that surfaces triggers and tailored insights.",
          "Support for managing pain, like sharing data with care providers and finding help.",
        ]} aside={<div className="board-pal" aria-hidden="true"><LiveMascot size={84} /></div>} />
      </Room>

      <Room id="r-challenge" n={4} name="Challenge" title="Quick on a bad day, useful to a doctor"
        intro={<p>The same app had to serve two very different moments: logging a flare-up while in pain, with as few taps and as little typing as possible, and turning many small logs into patterns and a clear record for a doctor. All of it is health data, which people should share only when, and with whom, they choose.</p>} />

      <Room id="r-process" n={5} name="Process" title="From dozens of ideas to one question per screen"
        intro={<p>We designed for Ollie Jones, a 25-year-old student with chronic back pain, built from patient forums and literature.</p>}>
        <div className="process">
          <Step n="5.1" title="Dozens of ideas, three features" how="Each feature changes from what we explored to what we chose"
            intro={<p>Crazy 8s and a feasibility-relevance matrix narrowed dozens of ideas to three core features. I built the low-fidelity prototypes and designed the final UI for tracking and insights.</p>}>
            <Island id="pp-features" />
            <Figure src={`${PP}/wireframes.jpg`} alt="Board of low- and mid-fidelity wireframes, pain scale explorations, icon samples, app icons, and body diagrams" caption="Wireframes & prototypes, low to mid fidelity" />
          </Step>
          <Step n="5.2" title="One question per screen" how="Tap Get Started"
            intro={<p>Eight short onboarding steps, each asking one thing, with “Skip” and contextual hints so logging stays quick even on a bad day.</p>}>
            <Island id="pp-onboarding" />
          </Step>
        </div>
        <Artifact year="Research" title="Meet Ollie, the persona we designed for" taught="Bio, symptoms, goals and needs, each mapped to the feature it led to.">
          <Island id="pp-research" />
        </Artifact>
      </Room>

      <Room id="r-solution" n={6} name="Solution" title="Tap through the app" how="Report pain, then tap the body"
        intro={<p>The final prototype. Press + to report pain; on the body map, every area can be selected on its own, front and back.</p>}>
        <Island id="painpal" />
        <Artifact year="Identity" title="Friendly on a bad day" taught="The app icon, icons, color and type were chosen to feel calm and approachable, so opening the app never feels clinical.">
          <Island id="pp-identity" />
        </Artifact>
      </Room>

      <Room id="r-impact" n={7} name="Testing" title="Tested with users, reviewed by a doctor"
        intro={<p>Think-aloud usability tests covered onboarding, recording pain and exploring insights, and we refined the prototype around simplicity, personalization and data privacy. A general practitioner saw potential to help recognize pain patterns, support earlier intervention through detailed logs, and reduce stigma with a friendly, privacy-conscious design.</p>} />

      <Room id="r-reflection" n={8} name="Reflection" last>
        <div style={{ display: "grid", gap: 16 }}>
          <NextCard title="What I learned">
            <p>Designing for people in pain means counting every tap. One question per screen, a tappable body map and checkboxes instead of free text did more for logging than any feature we added.</p>
          </NextCard>
          <NextCard title="What’s next">
            <p>The GP suggested integrating with healthcare systems and expanding to other conditions. Those would be the next two things to test.</p>
            <p className="fine" style={{ marginTop: 6 }}>
              Sources:{" "}
              <a className="jump" href="https://bmcpublichealth.biomedcentral.com/articles/10.1186/1471-2458-11-770" target="_blank" rel="noreferrer">Goldberg &amp; McGee (2011), BMC Public Health</a>
              {" · "}
              <a className="jump" href="https://pubmed.ncbi.nlm.nih.gov/27418853/" target="_blank" rel="noreferrer">Economic and social burden of chronic pain (PubMed)</a>
            </p>
          </NextCard>
        </div>
      </Room>
    </>
  );
}
