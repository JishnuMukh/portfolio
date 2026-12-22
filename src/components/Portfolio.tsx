import Link from "next/link";
import { about, caseStudies, site, type CaseStudy } from "@/data/content";

export type LayoutName = "a" | "b";

const LAYOUTS: Record<LayoutName, { name: string; summary: string; order: string[] }> = {
  a: {
    name: "Layout A",
    summary: "projects first",
    order: ["projects", "about", "profiles", "contact"],
  },
  b: {
    name: "Layout B",
    summary: "About first",
    order: ["about", "profiles", "projects", "contact"],
  },
};

function LayoutSwitch({ layout }: { layout: LayoutName }) {
  const here = LAYOUTS[layout];
  const otherKey: LayoutName = layout === "a" ? "b" : "a";
  const other = LAYOUTS[otherKey];
  return (
    <p className="layout-switch">
      You are viewing {here.name} ({here.summary}). Same content, different order.{" "}
      <Link href={`/layout-${otherKey}/`}>
        Switch to {other.name} ({other.summary})
      </Link>{" "}
      <Link href="/">Go to the current home page</Link>
    </p>
  );
}

function ExternalLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer">
      {children}
    </a>
  );
}

function AboutSection() {
  return (
    <section id="about" aria-labelledby="about-title" className="block">
      <h2 id="about-title">About</h2>
      {about.paragraphs.map((p) => (
        <p key={p}>{p}</p>
      ))}
      <p className="small-label">Interests</p>
      <ul className="chips">
        {about.interests.map((i) => (
          <li key={i}>{i}</li>
        ))}
      </ul>
      <p className="planned">
        <strong>{about.planned.label}:</strong> {about.planned.text}
      </p>
    </section>
  );
}

function ProfilesSection() {
  return (
    <section id="resume-and-profiles" aria-labelledby="profiles-title" className="block">
      <h2 id="profiles-title">Résumé and profiles</h2>
      <ul className="link-list">
        <li>
          <Link href="/resume/">Résumé (web draft)</Link> <span className="hint">readable on a phone</span>
        </li>
        <li>
          <ExternalLink href={site.github}>GitHub profile</ExternalLink> <span className="hint">my code</span>
        </li>
        <li>
          <ExternalLink href={site.linkedin}>LinkedIn profile</ExternalLink> <span className="hint">my background</span>
        </li>
      </ul>
    </section>
  );
}

function CaseStudyCard({ study }: { study: CaseStudy }) {
  const titleId = `${study.id}-title`;
  return (
    <article id={study.id} aria-labelledby={titleId} className="card">
      <p className="kind">{study.kind}</p>
      <h3 id={titleId}>{study.title}</h3>
      <p className="status">
        <strong>Status:</strong> {study.status}
      </p>
      <ul className="card-links" aria-label={`Links for ${study.title}`}>
        {study.links.map((l) => (
          <li key={l.href}>
            <ExternalLink href={l.href}>{l.label}</ExternalLink> <span className="hint">{l.hint}</span>
          </li>
        ))}
      </ul>
      {study.issues && (
        <>
          <p className="small-label">Peer review issues</p>
          <ul className="issue-links" aria-label={`Peer review issues for ${study.title}`}>
            {study.issues.map((l) => (
              <li key={l.href}>
                <ExternalLink href={l.href}>{l.label}</ExternalLink> <span className="hint">{l.hint}</span>
              </li>
            ))}
          </ul>
        </>
      )}
      <dl className="facts">
        {study.facts.map((fact) => (
          <div key={fact.label} className="fact">
            <dt>{fact.label}</dt>
            <dd>
              {fact.lines.map((line) => (
                <p key={line}>{line}</p>
              ))}
            </dd>
          </div>
        ))}
      </dl>
    </article>
  );
}

function ProjectsSection() {
  return (
    <section id="projects" aria-labelledby="projects-title" className="block">
      <h2 id="projects-title">Projects</h2>
      <p className="lead">
        Two course projects from IS117 (Intro to Website Development) and this portfolio itself. Finished and planned work is labeled in each.
      </p>
      {caseStudies.map((s) => (
        <CaseStudyCard key={s.id} study={s} />
      ))}
    </section>
  );
}

function ContactSection() {
  return (
    <section id="source-and-contact" aria-labelledby="contact-title" className="block">
      <h2 id="contact-title">Source and contact</h2>
      <p className="small-label">Source code</p>
      <ul className="link-list">
        <li>
          <ExternalLink href={site.repos.portfolio}>This portfolio</ExternalLink>
        </li>
        <li>
          <ExternalLink href={site.repos.tshirt}>T-shirt store</ExternalLink>
        </li>
        <li>
          <ExternalLink href={site.repos.group}>Tutoring booking (group)</ExternalLink>
        </li>
      </ul>
      <p className="small-label">Contact</p>
      <ul className="link-list">
        <li>
          <a href={`mailto:${site.email}`}>{site.email}</a>
        </li>
      </ul>
    </section>
  );
}

const SECTIONS: Record<string, () => React.ReactElement> = {
  about: AboutSection,
  profiles: ProfilesSection,
  projects: ProjectsSection,
  contact: ContactSection,
};

export function Portfolio({ layout }: { layout: LayoutName }) {
  const config = LAYOUTS[layout];
  return (
    <>
      <a className="skip-link" href="#main">
        Skip to main content
      </a>
      <header className="site-header">
        <LayoutSwitch layout={layout} />
        <h1>{site.name}</h1>
        <p className="role">{site.role}</p>
        <p className="header-note">{site.workflow}</p>
        <ul className="header-links" aria-label="Résumé and profiles, quick links">
          <li>
            <Link href="/resume/">Résumé</Link>
          </li>
          <li>
            <ExternalLink href={site.github}>GitHub</ExternalLink>
          </li>
          <li>
            <ExternalLink href={site.linkedin}>LinkedIn</ExternalLink>
          </li>
        </ul>
        <nav aria-label="Page sections">
          <ul>
            <li>
              <a href="#projects" className="primary-link">
                View projects
              </a>
            </li>
            <li>
              <a href="#about">About</a>
            </li>
            <li>
              <a href="#resume-and-profiles">Résumé and profiles</a>
            </li>
            <li>
              <a href="#source-and-contact">Source and contact</a>
            </li>
          </ul>
        </nav>
      </header>
      <main id="main" tabIndex={-1} data-layout={layout}>
        {config.order.map((key) => {
          const Section = SECTIONS[key];
          return <Section key={key} />;
        })}
      </main>
      <footer className="site-footer">
        <LayoutSwitch layout={layout} />
        <p>
          Built for IS117. Fictional store and unfinished work are labeled where they appear.
        </p>
      </footer>
    </>
  );
}
