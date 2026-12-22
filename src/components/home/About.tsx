"use client";

import { useRef } from "react";
import { about } from "@/data/portfolio";
import { about as courseAbout } from "@/data/content";
import { useSceneSection } from "@/lib/useSceneSection";
import { Reveal } from "@/components/ui/Reveal";

export function About() {
  const ref = useRef<HTMLElement>(null);
  useSceneSection(ref, 0.6, 0.5);

  return (
    <section id="about" ref={ref} aria-label="About" className="px-5 py-32 md:px-10 md:py-44">
      <div className="mx-auto grid max-w-[1600px] gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.4fr)] lg:gap-24">
        <Reveal>
          <p className="label text-signal">About</p>
        </Reveal>
        <div>
          <Reveal>
            <p className="mb-10 text-3xl leading-[1.25] font-light tracking-tight text-balance md:text-[2.75rem]">{about.lead}</p>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mb-12 max-w-2xl text-lg leading-relaxed text-mist">{about.body}</p>
          </Reveal>
          <Reveal delay={0.15}>
            <p className="label mb-4 text-mist">Interests</p>
            <ul className="flex flex-wrap gap-2">
              {about.interests.map((x) => (
                <li
                  key={x}
                  className="rounded-full border border-line px-4 py-2 text-sm text-ink/90 transition-colors duration-300 hover:border-signal/50 hover:text-signal"
                >
                  {x}
                </li>
              ))}
            </ul>
          </Reveal>
          <Reveal delay={0.2} className="mt-12 max-w-2xl border-l border-signal/60 pl-6">
            <p className="label mb-3 text-signal">{courseAbout.planned.label}</p>
            <p className="leading-relaxed text-ink/85">{courseAbout.planned.text}</p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
