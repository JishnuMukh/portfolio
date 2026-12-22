"use client";

import { targetRoles, toolkit } from "@/data/portfolio";
import { Reveal } from "@/components/ui/Reveal";

export function Toolkit() {
  return (
    <section aria-label="Toolkit and target roles" className="px-5 py-32 md:px-10 md:py-40">
      <div className="mx-auto max-w-[1600px]">
        <Reveal className="mb-16">
          <p className="label mb-5 text-signal">Toolkit</p>
          <h2 className="display glow text-[clamp(3rem,7vw,6.5rem)]">What I work with</h2>
        </Reveal>

        <div className="grid gap-x-12 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
          {toolkit.map((g, i) => (
            <Reveal key={g.group} delay={(i % 3) * 0.06}>
              <div className="group border-t border-line pt-6">
                <p className="label mb-4 flex items-center gap-3 text-mist transition-colors duration-300 group-hover:text-signal">
                  <span className="tabular-nums text-signal/70">{String(i + 1).padStart(2, "0")}</span>
                  {g.group}
                </p>
                <ul className="space-y-1.5">
                  {g.items.map((it) => (
                    <li
                      key={it}
                      className="text-xl font-light text-ink/90 transition-transform duration-300 hover:translate-x-1"
                    >
                      {it}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>

        {/* Target roles */}
        <div className="mt-36">
          <Reveal className="mb-12 grid gap-6 md:grid-cols-[1fr_1fr] md:items-end">
            <div>
              <p className="label mb-5 text-signal">Open to</p>
              <h2 className="display glow text-[clamp(3rem,7vw,6.5rem)]">Roles I&apos;m targeting</h2>
            </div>
            <p className="max-w-md text-lg leading-relaxed text-mist md:justify-self-end">
              Internships and entry-level roles in AI, data, and software, where I can learn from experienced people
              while shipping tools that teams rely on.
            </p>
          </Reveal>
          <ul className="border-b border-line">
            {targetRoles.map((r, i) => (
              <Reveal
                as="li"
                key={r}
                delay={Math.min(i, 4) * 0.04}
                className="group flex items-baseline justify-between gap-6 border-t border-line py-5 transition-colors duration-500 hover:bg-signal/[0.03] md:px-4"
              >
                <span className="flex items-baseline gap-5 md:gap-8">
                  <span className="label tabular-nums text-mist">{String(i + 1).padStart(2, "0")}</span>
                  <span className="display text-4xl transition-colors duration-500 group-hover:text-signal md:text-6xl">
                    {r}
                  </span>
                </span>
                <span className="hidden size-2 rounded-full bg-signal/0 transition-all duration-500 group-hover:bg-signal group-hover:shadow-[0_0_12px_var(--signal)] md:block" />
              </Reveal>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
