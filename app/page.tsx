import Image from "next/image";
import LocalInfo from "./components/LocalInfo";
import NameLockup from "./components/NameLockup";
import NowCorner from "./components/NowCorner";
import PhotoCollage from "./components/PhotoCollage";
import { ScrollReveal } from "./components/ScrollEffects";
import SelectedWork from "./components/SelectedWork";
import { EDUCATION, EMAIL, EXPERIENCE, LINKEDIN, RESUME, ROLE } from "./content/cv";

// The landing page: header, name and intro, the timeline of project previews, then About.
// Layout classes live in globals.css.
export default function Home() {
  return (
    <div id="top" className="min-h-screen bg-[#0B0B0C] text-[#EDEDEF] font-sans">
      <ScrollReveal />

      <header className="bar">
        <nav className="bar-nav" aria-label="On this page">
          <a href="#top" className="bar-me" aria-label="Back to top">
            <Image src="/about/avatar.jpg" alt="" width={68} height={68} priority />
          </a>
          <a href="#projects">Work</a>
          <a href="#about">About</a>
          <a href="#connect">Connect</a>
        </nav>
        <div className="bar-end">
          <NowCorner />
          <a href={RESUME} target="_blank" rel="noreferrer" className="btn-resume">Résumé</a>
        </div>
      </header>

      <main>
        <section className="home-wrap hero">
          <div>
            {/* Hover the name for the accent colors (components/NameLockup.tsx) */}
            <div className="hero-name"><NameLockup /></div>
            <p className="hero-role">{ROLE}</p>
          </div>
          <p className="hero-intro">
            Currently designing fundraising websites, campaigns and donation pages at YAI, a New York nonprofit supporting people with intellectual and developmental disabilities. MSc in Human-Computer Interaction, UCL.
          </p>
        </section>

        <SelectedWork />

        <section id="about" className="home-wrap about" aria-label="About">
          <div className="about-photo reveal">
            <Image src="/about/guillermo-san-blas.jpg" alt="Guillermo laughing at the San Blas market in Cusco, Peru" width={1040} height={1300} sizes="(max-width: 760px) 100vw, 33vw" />
          </div>
          <div className="about-text reveal">
            <p>
              I was born in New York City and grew up all over the country, including 10+ years in the southwest, before coming back to the city to study Psychology at NYU. I spent a lot of time outside the classroom scratching a creative itch with freelance design gigs across the five boroughs, then headed to London for an MSc in Human-Computer Interaction at UCL. Now back home in New York, I look to craft digital spaces that facilitate discovery and bring people closer together.
            </p>
            {/* Edit app/content/cv.ts */}
            <div className="facts">
              <h2>Experience</h2>
              <ul>{EXPERIENCE.map((j) => <li key={j.title + j.dates}><b>{j.title}</b><span>{j.org}</span><span className="when">{j.dates}</span></li>)}</ul>
              <h2>Education</h2>
              <ul>{EDUCATION.map((e) => <li key={e.degree}><b>{e.degree}</b><span>{e.school}</span></li>)}</ul>
            </div>
          </div>
        </section>

        {/* Photos are listed in app/collage.ts */}
        <section className="home-wrap" aria-label="Photos"><PhotoCollage /></section>
      </main>

      <footer id="connect" className="home-wrap foot">
        <nav aria-label="Contact">
          <a href={`mailto:${EMAIL}`}>Email</a>
          <a href={LINKEDIN} target="_blank" rel="noreferrer">LinkedIn</a>
          <a href={RESUME} target="_blank" rel="noreferrer">Résumé</a>
        </nav>
        <LocalInfo />
      </footer>
    </div>
  );
}
