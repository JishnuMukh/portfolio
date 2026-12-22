"use client";

import { useRef } from "react";
import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";
import { moreWork, projects, type CaseStudy } from "@/data/portfolio";
import { useSceneSection } from "@/lib/useSceneSection";
import { Reveal } from "@/components/ui/Reveal";
import { ProjectLinks } from "@/components/ProjectLinks";
import { ProjectPreview } from "@/components/previews/ProjectPreview";

function Chapter({ project, flip }: { project: CaseStudy; flip: boolean }) {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const previewY = useTransform(scrollYProgress, [0, 1], [70, -70]);
  const numeralY = useTransform(scrollYProgress, [0, 1], [-60, 80]);

  return (
    <article ref={ref} className="relative mx-auto grid max-w-[1600px] items-center gap-14 py-24 md:py-36 lg:grid-cols-2 lg:gap-20">
      {/* Oversized outline numeral drifting behind */}
      <motion.span
        style={{ y: numeralY }}
        aria-hidden="true"
        className={`display pointer-events-none absolute -top-6 text-[clamp(10rem,30vw,26rem)] text-transparent [-webkit-text-stroke:1px_rgba(184,205,242,0.12)] ${
          flip ? "right-0" : "left-0"
        }`}
      >
        {project.index}
      </motion.span>

      <div className={`relative ${flip ? "lg:order-2" : ""}`}>
        <Reveal>
          <p className="label mb-5 text-signal">Chapter {project.index}</p>
          <h3 className="display glow mb-6 text-[clamp(3.4rem,7vw,6.5rem)]">{project.title}</h3>
          <p className="mb-8 max-w-xl text-xl leading-relaxed text-ink/85">{project.tagline}</p>
        </Reveal>

        <Reveal delay={0.1} className="mb-8 max-w-xl">
          <p className="label mb-2 text-mist">My role</p>
          <p className="leading-relaxed text-ink/90">{project.role}</p>
        </Reveal>

        <Reveal delay={0.15}>
          <ul className="mb-10 max-w-xl divide-y divide-line border-y border-line">
            {project.results.map((r) => (
              <li key={r.label} className="flex items-baseline gap-5 py-3.5">
                <span className="display min-w-[9.5rem] shrink-0 whitespace-nowrap text-3xl text-signal md:text-4xl">{r.value}</span>
                <span className="text-sm leading-snug text-mist">{r.label}</span>
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal delay={0.2} className="flex flex-wrap items-center gap-x-6 gap-y-5">
          <Link
            href={`/work/${project.slug}`}
            className="group inline-flex items-center gap-3 rounded-full bg-ink py-3.5 pr-5 pl-6 text-sm font-medium text-midnight transition-all duration-300 hover:bg-signal"
          >
            Read the case study
            <span className="grid size-6 place-items-center rounded-full bg-midnight text-ink transition-transform duration-300 group-hover:translate-x-1">
              →
            </span>
          </Link>
          <ProjectLinks title={project.title} links={project.links} />
          <ul className="flex w-full flex-wrap gap-x-3 gap-y-1">
            {project.tech.map((t) => (
              <li key={t} className="label text-[10px] text-mist">
                {t}
              </li>
            ))}
          </ul>
        </Reveal>
      </div>

      <motion.div style={{ y: previewY }} className={`relative ${flip ? "lg:order-1" : ""}`}>
        <ProjectPreview preview={project.preview} limit={1} />
      </motion.div>
    </article>
  );
}

export function Work() {
  const ref = useRef<HTMLElement>(null);
  useSceneSection(ref, 1.15, 0.42);

  return (
    <section id="work" ref={ref} className="relative px-5 pt-24 md:px-10 md:pt-28">
      <div className="mx-auto max-w-[1600px]">
        <Reveal>
          <p className="label mb-5 text-signal">Work</p>
          <h2 className="display glow max-w-5xl text-[clamp(3.6rem,10vw,9.5rem)]">Selected work</h2>
          <p className="mt-6 max-w-lg text-lg leading-relaxed text-mist">
            Three projects, each with a full case study: the problem, my role, how it was built, and what it achieved.
          </p>
        </Reveal>
      </div>
      {projects.map((p, i) => (
        <Chapter key={p.slug} project={p} flip={i % 2 === 1} />
      ))}

      <Reveal className="mx-auto max-w-[1600px] pb-24 md:pb-36">
        <h3 className="label mb-4 text-mist">Also built</h3>
        <ul className="divide-y divide-line border-y border-line">
          {moreWork.map((p) => (
            <li key={p.title} className="flex flex-col gap-3 py-5 md:flex-row md:items-center md:gap-8">
              <span className="shrink-0 text-lg md:w-48">{p.title}</span>
              <span className="flex-1 leading-relaxed text-mist">{p.text}</span>
              <ProjectLinks title={p.title} links={p.links} />
            </li>
          ))}
        </ul>
      </Reveal>
    </section>
  );
}
