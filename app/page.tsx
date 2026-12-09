import SelectedWork from "./components/SelectedWork";
import LocalInfo from "./components/LocalInfo";
import NowCards from "./components/NowCards";
import ArrowUpRight from "./components/ArrowUpRight";
import NameLockup from "./components/NameLockup";
import PhotoCollage from "./components/PhotoCollage";
import { ScrollReveal, ScrollWords, Words } from "./components/ScrollEffects";
import { EDUCATION, EMAIL, EXPERIENCE, LINKEDIN, ROLE, SKILLS } from "./content/cv";

// The landing page uses the whole screen on a 12-column grid: section labels sit in the
// first two columns, content in the rest. Layout classes (.home-*) live in globals.css.
const pill = "hl-outline group inline-flex items-center px-4 py-2 rounded-full bg-white/5 border border-white/10 text-sm";

export default function Home() {
  return (
    <main className="min-h-screen bg-[#0B0B0C] text-[#EDEDEF] font-sans overflow-x-clip">
      <ScrollReveal />

      {/* Header Bar */}
      <header className="home-bar">
        <div className="home-wrap home-bar-in">
          <LocalInfo />
          <nav>
            <a href="#projects" className="accent-magenta hl-pill text-[#888890]">Work</a>
            <a href="#about" className="accent-cyan hl-pill text-[#888890]">About</a>
            <a href="/cv" className="accent-yellow hl-pill text-[#888890]">Résumé</a>
            <a href="#connect" className="accent-yellow hl-pill text-[#888890]">Connect</a>
          </nav>
        </div>
      </header>

      {/* Name — fills the width of the screen; hover it for the accent colors (components/NameLockup.tsx) */}
      <section id="top" className="home-wrap home-hero">
        <NameLockup />
      </section>
      <div className="home-wrap">
        <div className="home-grid home-sub">
          <div className="home-role reveal">
            <p className="home-role-t"><strong>{ROLE}</strong> · MSc Human-Computer Interaction, UCL</p>
            <p>I design and build fundraising websites, campaigns and donation pages for YAI, a New York nonprofit supporting people with intellectual and developmental disabilities (I/DD), from user research to the live build.</p>
          </div>
        </div>
      </div>

      {/* Selected Work — list + case studies live in components/SelectedWork.tsx */}
      <SelectedWork />

      {/* About — the text brightens word by word as you scroll */}
      <section id="about" className="home-wrap home-sec">
        <div className="home-grid">
          <h2 className="home-lbl reveal">About</h2>
          <ScrollWords className="home-about">
            <p className="reveal">
              <Words>{"I’m a UX and product designer working in nonprofit fundraising. At YAI Network, I own projects end to end: researching what users and stakeholders need, designing and testing the pages, and building them live. Today I also manage corporate partnerships with sponsors like Waymo, Marsh and DailyPay, supporting YAI’s programs for people with I/DD across "}</Words>
              <strong><Words>New York</Words></strong>
              <Words>{"."}</Words>
            </p>
            <p className="reveal">
              <Words>
                {"I was born in New York City and grew up all over the country, including 10+ years in the southwest, before coming back to the city to study Psychology at NYU. I spent a lot of time outside the classroom scratching a creative itch with freelance design gigs across the five boroughs, then headed to London for an MSc in Human-Computer Interaction at UCL."}
              </Words>
            </p>
            <p className="reveal">
              <Words>{"In all my projects, I look to craft digital spaces that facilitate discovery and bring people closer together."}</Words>
            </p>
          </ScrollWords>
        </div>
      </section>

      {/* Experience, education and skills — edit app/content/cv.ts */}
      <section id="experience" className="home-wrap home-sec">
        <div className="home-grid">
          <h2 className="home-lbl reveal">Experience</h2>
          <div className="home-main home-cv reveal">
            <ol className="cv-jobs">
              {EXPERIENCE.map((j) => (
                <li key={j.title + j.dates}>
                  <span className="cv-dates">{j.dates}</span>
                  <div>
                    <h3>{j.title}</h3>
                    <p className="cv-org">{j.org} · {j.place}</p>
                  </div>
                </li>
              ))}
            </ol>
            <div className="cv-cols">
              <div>
                <h3 className="cv-h">Education</h3>
                <ul>{EDUCATION.map((e) => <li key={e.degree}><b>{e.degree}</b><span>{e.school} · {e.dates}</span></li>)}</ul>
              </div>
              <div>
                <h3 className="cv-h">Skills</h3>
                <ul>{SKILLS.map((g) => <li key={g.group}><b>{g.group}</b><span>{g.items.join(", ")}</span></li>)}</ul>
              </div>
            </div>
            <a href="/cv" className={"accent-cyan " + pill}>View full résumé<ArrowUpRight /></a>
          </div>
        </div>
      </section>

      {/* Photo collage — photos are listed in app/collage.ts */}
      <section className="home-wrap home-sec" aria-label="Photos">
        <PhotoCollage />
      </section>

      {/* Listening & Reading — edit what's shown in app/now.ts */}
      <section className="home-wrap home-sec">
        <div className="home-grid">
          <h2 className="home-lbl reveal">Listening &amp; Reading</h2>
          <div className="home-main"><NowCards /></div>
        </div>
      </section>

      {/* Footer / Connect */}
      <footer id="connect" className="home-wrap home-foot">
        <div className="home-grid">
          <h2 className="home-lbl reveal">Connect</h2>
          <div className="home-main reveal flex flex-wrap gap-3">
            <a href={`mailto:${EMAIL}`} className={"accent-cyan " + pill}>
              {EMAIL}
            </a>
            <a href={LINKEDIN} target="_blank" rel="noreferrer" className={"accent-magenta " + pill}>
              LinkedIn<ArrowUpRight />
            </a>
            <a href="/cv" className={"accent-yellow " + pill}>
              Résumé<ArrowUpRight />
            </a>
          </div>
        </div>
        <div className="home-fine">
          <p>hecho con cariño</p>
          <p>Brooklyn, New York City · 2026</p>
        </div>
      </footer>
    </main>
  );
}
