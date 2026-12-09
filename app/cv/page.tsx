import type { Metadata } from "next";
import Link from "next/link";
import { EDUCATION, EMAIL, EXPERIENCE, LINKEDIN, ROLE, SKILLS, SUMMARY } from "../content/cv";
import { projects } from "../projects";
import "./cv.css";

// A plain-text résumé: easy for people, screen readers and applicant tracking systems to read,
// and it prints cleanly to PDF (File → Print → Save as PDF). Content lives in app/content/cv.ts.

export const metadata: Metadata = {
  title: `Résumé — Guillermo Valdivia, ${ROLE}`,
  description: SUMMARY,
};

export default function CV() {
  const work = projects.filter((p) => p.group !== "More work");
  return (
    <main className="cv">
      <nav className="cv-nav" aria-label="Site">
        <Link href="/">← guillermovaldivia.com</Link>
        <span className="cv-print">To save as PDF: File → Print → Save as PDF</span>
      </nav>

      <header>
        <h1>Guillermo Valdivia</h1>
        <p className="cv-role">{ROLE}</p>
        <p className="cv-contact">
          Brooklyn, New York · <a href={`mailto:${EMAIL}`}>{EMAIL}</a> · <a href={LINKEDIN}>linkedin.com/in/guillermovaldiviae</a> · <a href="https://guillermovaldivia.com">guillermovaldivia.com</a>
        </p>
      </header>

      <section>
        <h2>Summary</h2>
        <p>{SUMMARY} MSc in Human-Computer Interaction, University College London; BA in Psychology, New York University.</p>
      </section>

      <section>
        <h2>Experience</h2>
        {EXPERIENCE.map((j) => (
          <article key={j.title + j.dates}>
            <h3>{j.title} <span>· {j.org}, {j.place}</span></h3>
            <p className="cv-when">{j.dates}</p>
            <ul>{j.points.map((pt) => <li key={pt}>{pt}</li>)}</ul>
          </article>
        ))}
      </section>

      <section>
        <h2>Selected case studies</h2>
        <ul>
          {work.map((p) => (
            <li key={p.slug}><a href={`https://guillermovaldivia.com/work/${p.slug}`}>{p.title}</a> ({p.type}): {p.summary}</li>
          ))}
        </ul>
      </section>

      <section>
        <h2>Education</h2>
        <ul>{EDUCATION.map((e) => <li key={e.degree}><b>{e.degree}</b>, {e.school}, {e.dates}</li>)}</ul>
      </section>

      <section>
        <h2>Skills & tools</h2>
        <ul>{SKILLS.map((g) => <li key={g.group}><b>{g.group}:</b> {g.items.join(", ")}</li>)}</ul>
      </section>
    </main>
  );
}
