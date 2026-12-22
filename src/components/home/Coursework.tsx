"use client";

import { useRef } from "react";
import Image from "next/image";
import { caseStudies, type CardLink, type CaseStudy } from "@/data/content";
import { asset } from "@/lib/asset";
import { useSceneSection } from "@/lib/useSceneSection";

/**
 * The three IS117 articles. Their ids (#tshirt, #group, #portfolio) are the links
 * submitted for the Final Products, so do not rename them. The words come from
 * content.ts, which the earlier Layout A and Layout B also use.
 */
const shots: Record<string, { src: string; alt: string }> = {
  tshirt: { src: "/work/staple-cut.jpg", alt: "The Staple Cut store home page" },
  group: { src: "/work/tutoring.jpg", alt: "The tutoring booking page listing tutors, prices and open times" },
};

function Links({ items, label, className = "" }: { items: CardLink[]; label: string; className?: string }) {
  return (
    <ul className={`flex flex-wrap gap-2 ${className}`} aria-label={label}>
      {items.map((l) => (
        <li key={l.href}>
          <a
            href={l.href}
            title={l.hint}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-11 items-center rounded-full border border-line px-4 py-2 text-sm transition-colors duration-300 hover:border-signal/50 hover:bg-signal/[0.06]"
          >
            {l.label}
          </a>
        </li>
      ))}
    </ul>
  );
}

function Article({ study }: { study: CaseStudy }) {
  const shot = shots[study.id];
  const titleId = `${study.id}-title`;
  return (
    <article id={study.id} aria-labelledby={titleId} className="border-t border-line py-20 md:py-28">
      <div className={`grid items-center gap-12 lg:gap-20 ${shot ? "lg:grid-cols-2" : ""}`}>
        <div>
          <p className="label mb-5 leading-relaxed text-signal">{study.kind}</p>
          <h3 id={titleId} className="display glow mb-6 text-[clamp(3rem,6vw,5.5rem)]">
            {study.title.split(/(T-shirt)/).map((part) =>
              part === "T-shirt" ? (
                <span key={part} className="whitespace-nowrap">
                  {part}
                </span>
              ) : (
                part
              ),
            )}
          </h3>
          <Links items={study.links} label={`Links for ${study.title}`} className="card-links mb-8" />
          <p className="max-w-2xl leading-relaxed text-ink/85">
            <span className="text-signal">Status:</span> {study.status}
          </p>
        </div>
        {shot && (
          <Image
            src={asset(shot.src)}
            width={1280}
            height={800}
            alt={shot.alt}
            className="h-auto w-full rounded-2xl border border-line"
          />
        )}
      </div>
      <dl className="facts mt-14 grid gap-x-16 gap-y-10 md:grid-cols-2">
        {study.facts.map((f) => (
          <div key={f.label}>
            <dt className="mb-3 text-lg font-medium text-signal">{f.label}</dt>
            <dd className="space-y-3 leading-relaxed text-ink/85">
              {f.lines.map((line) => (
                <p key={line}>{line}</p>
              ))}
            </dd>
          </div>
        ))}
      </dl>
      {study.issues && (
        <div className="mt-12">
          <p className="mb-4 text-lg font-medium text-signal">Peer review issues</p>
          <Links items={study.issues} label={`Peer review issues for ${study.title}`} className="issue-links" />
        </div>
      )}
    </article>
  );
}

export function Coursework() {
  const ref = useRef<HTMLElement>(null);
  useSceneSection(ref, 1.3, 0.3);
  return (
    <section id="projects" ref={ref} aria-labelledby="coursework-title" className="px-5 pt-24 md:px-10 md:pt-28">
      <div className="mx-auto max-w-[1600px]">
        <h2 id="coursework-title" className="display glow text-[clamp(3.6rem,10vw,9.5rem)]">
          IS117 projects
        </h2>
        <p className="mt-6 mb-16 max-w-xl text-lg leading-relaxed text-mist">
          Two course projects from Intro to Website Development, and this site itself. Each one says what is finished,
          what I checked and what is still open.
        </p>
        {caseStudies.map((s) => (
          <Article key={s.id} study={s} />
        ))}
      </div>
    </section>
  );
}
