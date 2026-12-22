"use client";

import { useEffect } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import type { CaseStudy } from "@/data/portfolio";
import { setScene } from "@/lib/sceneState";
import { Reveal } from "@/components/ui/Reveal";
import { ProjectLinks } from "@/components/ProjectLinks";
import { ProjectPreview } from "@/components/previews/ProjectPreview";

const ease = [0.22, 1, 0.36, 1] as const;

function Block({ n, title, children }: { n: string; title: string; children: React.ReactNode }) {
  return (
    <Reveal className="grid gap-6 border-t border-line py-14 md:grid-cols-[minmax(0,280px)_1fr] md:gap-16 md:py-20">
      <div>
        <p className="label mb-3 text-signal">{n}</p>
        <h2 className="display text-5xl md:text-6xl">{title}</h2>
      </div>
      <div className="max-w-3xl">{children}</div>
    </Reveal>
  );
}

export function CaseStudyView({ project }: { project: CaseStudy }) {
  // Each case study tints the field differently: grid for the scouting data, clusters for the rest.
  useEffect(() => {
    setScene(project.preview.kind === "board" ? 1.3 : 2.2, 0.38);
    window.scrollTo(0, 0);
  }, [project]);

  return (
    <article className="px-5 md:px-10">
      <header className="mx-auto flex min-h-[88svh] max-w-[1600px] flex-col justify-end pt-32 pb-14">
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.8 }}>
          <Link href="/#work" className="label mb-10 inline-block text-mist transition-colors hover:text-ink">
            ← All work
          </Link>
          <p className="label mb-5 text-signal">Case study {project.index}</p>
        </motion.div>
        <motion.h1
          initial={{ opacity: 0, y: 40, filter: "blur(10px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          transition={{ duration: 1.1, ease }}
          className="display glow max-w-6xl text-[clamp(3.8rem,11vw,11rem)]"
        >
          {project.title}
        </motion.h1>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 1, ease }}
          className="mt-10 grid gap-8 md:grid-cols-[1.4fr_1fr]"
        >
          <p className="max-w-2xl text-2xl leading-snug font-light text-ink/90">{project.tagline}</p>
          <dl className="grid grid-cols-2 gap-6 text-sm">
            <div className="col-span-2">
              <dt className="label mb-2 text-mist">My role</dt>
              <dd className="leading-relaxed">{project.role}</dd>
            </div>
            <div className="col-span-2">
              <dt className="label mb-2 text-mist">Tech</dt>
              <dd className="flex flex-wrap gap-2">
                {project.tech.map((t) => (
                  <span key={t} className="rounded-full border border-line px-3 py-1 font-mono text-xs text-ink/85">
                    {t}
                  </span>
                ))}
              </dd>
            </div>
            {project.links && (
              <div className="col-span-2">
                <dt className="label mb-2 text-mist">Links</dt>
                <dd>
                  <ProjectLinks title={project.title} links={project.links} />
                </dd>
              </div>
            )}
          </dl>
        </motion.div>
      </header>

      <div className="mx-auto max-w-[1600px]">
        <Block n="01" title="The problem">
          <p className="text-xl leading-relaxed text-ink/90">{project.problem}</p>
        </Block>

        <Block n="02" title="My contributions">
          <ul className="space-y-4">
            {project.contributions.map((c) => (
              <li key={c} className="flex gap-4 text-lg leading-relaxed text-ink/90">
                <span className="mt-3 h-px w-5 shrink-0 bg-signal" />
                {c}
              </li>
            ))}
          </ul>
        </Block>

        <Block n="03" title="How it was built">
          <ol className="space-y-5">
            {project.build.map((b, i) => (
              <li key={b} className="grid grid-cols-[2.5rem_1fr] text-lg leading-relaxed text-ink/90">
                <span className="label pt-1.5 text-mist">{String(i + 1).padStart(2, "0")}</span>
                {b}
              </li>
            ))}
          </ol>
          <div className={`mt-12 ${project.preview.kind === "board" ? "max-w-xl" : ""}`}>
            <ProjectPreview preview={project.preview} />
          </div>
        </Block>

        <Block n="04" title="Results">
          <ul className="divide-y divide-line border-y border-line">
            {project.results.map((r) => (
              <li key={r.label} className="grid gap-2 py-6 sm:grid-cols-[minmax(0,320px)_1fr] sm:items-baseline sm:gap-8">
                <span className="display glow text-5xl whitespace-nowrap text-signal md:text-6xl">{r.value}</span>
                <span className="text-lg text-ink/80">{r.label}</span>
              </li>
            ))}
          </ul>
        </Block>
      </div>
    </article>
  );
}
