import type { Metadata } from "next";
import Link from "next/link";
import { resume, site } from "@/data/content";

export const metadata: Metadata = { title: "Résumé, Jishnu Mukherjee" };

export default function Resume() {
  return (
    <>
      <a className="skip-link" href="#main">
        Skip to main content
      </a>
      <header className="site-header">
        <p className="layout-switch">
          <Link href="/">Back to portfolio</Link>
        </p>
        <h1>{site.name}</h1>
        <p className="role">
          {site.location} | <a href={`mailto:${site.email}`}>{site.email}</a>
        </p>
        <p className="hint">Résumé. {resume.updated}.</p>
      </header>
      <main id="main" tabIndex={-1} className="resume">
        <section aria-labelledby="edu-title" className="block">
          <h2 id="edu-title">Education</h2>
          {resume.education.map((e) => (
            <div key={e.org} className="entry">
              <h3>{e.org}</h3>
              <p className="hint">{e.place}</p>
              {e.lines.map((l) => (
                <p key={l}>{l}</p>
              ))}
            </div>
          ))}
        </section>
        <section aria-labelledby="exp-title" className="block">
          <h2 id="exp-title">Experience</h2>
          {resume.experience.map((e) => (
            <div key={`${e.org}-${e.role}-${e.dates}`} className="entry">
              <h3>
                {e.role}, {e.org}
              </h3>
              <p className="hint">
                {[e.dates, e.place].filter(Boolean).join(" | ")}
              </p>
              <ul>
                {e.lines.map((l) => (
                  <li key={l}>{l}</li>
                ))}
              </ul>
            </div>
          ))}
        </section>
        <section aria-labelledby="proj-title" className="block">
          <h2 id="proj-title">Projects</h2>
          {resume.projects.map((p) => (
            <div key={p.title} className="entry">
              <h3>{p.title}</h3>
              <p className="hint">{p.tech}</p>
              <ul>
                {p.lines.map((l) => (
                  <li key={l}>{l}</li>
                ))}
              </ul>
            </div>
          ))}
          <p>
            Course projects from IS117 are on the <Link href="/#projects">portfolio page</Link>.
          </p>
        </section>
        <section aria-labelledby="awards-title" className="block">
          <h2 id="awards-title">Awards and honors</h2>
          <ul>
            {resume.awards.map((a) => (
              <li key={a.year}>
                <strong>{a.year}:</strong> {a.text}
              </li>
            ))}
          </ul>
        </section>
      </main>
      <footer className="site-footer">
        <p>
          <a href={site.github} target="_blank" rel="noopener noreferrer">
            GitHub
          </a>{" "}
          |{" "}
          <a href={site.linkedin} target="_blank" rel="noopener noreferrer">
            LinkedIn
          </a>
        </p>
      </footer>
    </>
  );
}
