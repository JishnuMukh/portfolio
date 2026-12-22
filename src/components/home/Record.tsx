"use client";

import { useRef } from "react";
import { awards, education, record, type RecordEntry } from "@/data/portfolio";
import { useSceneSection } from "@/lib/useSceneSection";
import { Reveal } from "@/components/ui/Reveal";

function Row({ e, i }: { e: RecordEntry; i: number }) {
  return (
    <Reveal
      as="li"
      delay={Math.min(i, 3) * 0.05}
      className="group grid gap-4 border-t border-line py-10 transition-colors duration-500 hover:bg-signal/[0.025] md:grid-cols-[minmax(0,260px)_minmax(0,1fr)_minmax(0,320px)] md:gap-10 md:px-4"
    >
      <div>
        <p className="display text-3xl text-mist transition-colors duration-500 group-hover:text-signal md:text-4xl">
          {e.period || "—"}
        </p>
        <p className="label mt-2 text-[10px] text-mist/80">{e.location}</p>
      </div>
      <div>
        <h3 className="display mb-1 text-4xl md:text-5xl">{e.role}</h3>
        <p className="mb-4 text-signal">{e.org}</p>
        {e.points.length > 0 && (
          <ul className="space-y-2.5">
            {e.points.map((p) => (
              <li key={p} className="flex gap-3 leading-relaxed text-ink/80">
                <span className="mt-3 h-px w-3 shrink-0 bg-mist/60" />
                {p}
              </li>
            ))}
          </ul>
        )}
      </div>
      {e.stats && (
        <ul className="space-y-4 md:pt-2">
          {e.stats.map((s) => (
            <li key={s.label}>
              <p className="display glow text-3xl whitespace-nowrap text-signal md:text-4xl 2xl:text-5xl">{s.value}</p>
              <p className="text-sm text-mist">{s.label}</p>
            </li>
          ))}
        </ul>
      )}
    </Reveal>
  );
}

export function Record() {
  const ref = useRef<HTMLElement>(null);
  useSceneSection(ref, 2, 0.38);

  return (
    <section id="record" ref={ref} className="px-5 py-32 md:px-10 md:py-44">
      <div className="mx-auto max-w-[1600px]">
        <Reveal className="mb-16 md:mb-24">
          <p className="label mb-5 text-signal">Record</p>
          <h2 className="display glow text-[clamp(3.6rem,10vw,9.5rem)]">Seasons and roles</h2>
        </Reveal>

        <ol className="border-b border-line">
          {record.map((e, i) => (
            <Row key={`${e.role}-${e.org}`} e={e} i={i} />
          ))}
        </ol>

        {/* Education + awards */}
        <div className="mt-28 grid gap-20 lg:grid-cols-2 lg:gap-24">
          <div>
            <Reveal>
              <p className="label mb-8 text-signal">Education</p>
            </Reveal>
            <ul className="space-y-10">
              {education.map((e, i) => (
                <Reveal as="li" key={e.org} delay={i * 0.06}>
                  <p className="label mb-3 text-mist">{e.period}</p>
                  <h3 className="display text-4xl md:text-5xl">{e.role}</h3>
                  <p className="mt-1 text-signal">{e.org}</p>
                  <p className="label mt-2 text-[10px] text-mist/80">{e.location}</p>
                </Reveal>
              ))}
            </ul>
          </div>

          <div>
            <Reveal>
              <p className="label mb-8 text-signal">Awards and honors</p>
            </Reveal>
            <ul className="space-y-10">
              {awards.map((a, i) => (
                <Reveal as="li" key={a.year} delay={i * 0.06} className="grid grid-cols-[5.5rem_1fr] gap-6">
                  <span className="display text-5xl text-mist">{a.year}</span>
                  <div>
                    <ul className="space-y-2">
                      {a.items.map((it) => (
                        <li key={it} className="leading-snug text-ink/90">
                          {it}
                        </li>
                      ))}
                    </ul>
                    <p className="label mt-3 text-[10px] text-mist/80">{a.team}</p>
                  </div>
                </Reveal>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
