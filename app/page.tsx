import LocalInfo from "./components/LocalInfo";
import NameLockup from "./components/NameLockup";
import NowCorner from "./components/NowCorner";
import PhotoCollage from "./components/PhotoCollage";
import { ScrollReveal } from "./components/ScrollEffects";
import SelectedWork from "./components/SelectedWork";
import { EMAIL, LINKEDIN, RESUME, ROLE } from "./content/cv";

// The landing page: header, name and intro, the project previews, then About.
// Layout classes live in globals.css.
export default function Home() {
  return (
    <div id="top" className="min-h-screen bg-[#0B0B0C] text-[#EDEDEF] font-sans">
      <ScrollReveal />

      <header className="lp-bar">
        <nav className="lp-bar-nav" aria-label="On this page">
          <a href="#projects">Work</a>
          <a href="#about">About</a>
          <a href="#connect">Connect</a>
        </nav>
        <NowCorner />
      </header>

      <main>
        <section className="home-wrap lp-hero">
          <div>
            {/* Hover the name for the accent colors (components/NameLockup.tsx) */}
            <div className="lp-hero-name"><NameLockup /></div>
            <p className="lp-hero-role">{ROLE}</p>
          </div>
          <p className="lp-hero-intro">
            Currently designing fundraising websites, campaigns and donation pages at YAI, a New York nonprofit supporting people with intellectual and developmental disabilities. MSc in Human-Computer Interaction, UCL.
          </p>
        </section>

        <SelectedWork />

        {/* Photos are listed in app/collage.ts */}
        <section id="about" className="home-wrap lp-about" aria-label="About">
          <p className="lp-about-text reveal">
            I was born in New York City and grew up all over the country, including 10+ years in the southwest, before coming back to the city to study Psychology at NYU. I spent a lot of time outside the classroom scratching a creative itch with freelance design gigs across the five boroughs, then headed to London for an MSc in Human-Computer Interaction at UCL. Now back home in New York, I look to craft digital spaces that facilitate discovery and bring people closer together.
          </p>
          <div className="reveal"><PhotoCollage /></div>
        </section>
      </main>

      <footer id="connect" className="home-wrap lp-foot">
        <nav aria-label="Contact">
          <a href={`mailto:${EMAIL}`}>Email</a>
          <a href={LINKEDIN} target="_blank" rel="noreferrer">LinkedIn</a>
          <a href={RESUME} target="_blank" rel="noreferrer">Résumé</a>
        </nav>
        <p lang="es">hecho con cariño</p>
        <LocalInfo />
      </footer>
    </div>
  );
}
