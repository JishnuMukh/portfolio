import type { Metadata } from "next";
import Link from "next/link";
import { resume, site } from "@/data/content";
import { ResumeButton } from "@/components/ResumeButton";

export const metadata: Metadata = { title: "Résumé, Jishnu Mukherjee" };

function Block({ id, title, children }: { id: string; title: string; children: React.ReactNode }) {
  return (
    <section aria-labelledby={id} className="grid gap-6 border-t border-line py-12 md:grid-cols-[220px_1fr] md:gap-12">
      <h2 id={id} className="display text-4xl">
        {title}
      </h2>
      <div className="space-y-10">{children}</div>
    </section>
  );
}

function Entry({ title, note, lines }: { title: string; note: string; lines: string[] }) {
  return (
    <div>
      <h3 className="text-xl">{title}</h3>
      <p className="mt-1 text-sm text-mist">{note}</p>
      <ul className="mt-4 list-disc space-y-2 pl-5 leading-relaxed text-ink/85 marker:text-signal">
        {lines.map((l) => (
          <li key={l}>{l}</li>
        ))}
      </ul>
    </div>
  );
}

export default function Resume() {
  return (
    <div className="px-5 pt-32 pb-24 md:px-10">
      <div className="mx-auto max-w-5xl">
        <Link href="/" className="text-mist underline decoration-line underline-offset-4 hover:text-ink">
          Back to portfolio
        </Link>
        <h1 className="display glow mt-8 text-[clamp(3.2rem,10vw,7rem)]">{site.name}</h1>
        <p className="mt-6 mb-8 break-words text-ink/85">
          {site.location} | <a href={`mailto:${site.email}`} className="underline decoration-line underline-offset-4">{site.email}</a>
        </p>
        <ResumeButton variant="solid" className="mb-16" />
        <Block id="edu-title" title="Education">
          {resume.education.map((e) => (
            <Entry key={e.org} title={e.org} note={e.place} lines={e.lines} />
          ))}
        </Block>
        <Block id="exp-title" title="Experience">
          {resume.experience.map((e) => (
            <Entry
              key={`${e.org}-${e.role}-${e.dates}`}
              title={`${e.role}, ${e.org}`}
              note={[e.dates, e.place].filter(Boolean).join(" | ")}
              lines={e.lines}
            />
          ))}
        </Block>
        <Block id="proj-title" title="Projects">
          {resume.projects.map((p) => (
            <Entry key={p.title} title={p.title} note={p.tech} lines={p.lines} />
          ))}
          <p>
            Course projects from IS117 are on the{" "}
            <Link href="/#projects" className="underline decoration-line underline-offset-4">
              portfolio page
            </Link>
            .
          </p>
        </Block>
        <Block id="awards-title" title="Awards">
          <ul className="space-y-3 leading-relaxed text-ink/85">
            {resume.awards.map((a) => (
              <li key={a.year}>
                <strong>{a.year}:</strong> {a.text}
              </li>
            ))}
          </ul>
        </Block>
      </div>
    </div>
  );
}
