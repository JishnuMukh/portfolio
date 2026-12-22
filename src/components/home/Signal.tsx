"use client";

import { useMemo, useRef, useState } from "react";
import { AnimatePresence, motion, useMotionValueEvent, useScroll, useTransform } from "framer-motion";
import { signalSteps } from "@/data/portfolio";
import { setScene } from "@/lib/sceneState";

/**
 * Sticky, scroll-driven sequence. As the visitor scrolls through this tall
 * section, the 3D field resolves (noise → grid → clusters → signal) and the
 * readout panel steps through Collect · Clean · Model · Decide.
 * Clearly labelled illustrative: it describes an approach, not a real pipeline.
 */

const BARS = 28;

function Meter({ step }: { step: number }) {
  // Bars go from random heights (noise) to one clean peak (signal).
  const noise = useMemo(() => Array.from({ length: BARS }, (_, i) => 0.25 + ((i * 7919) % 13) / 18), []);
  const heights = noise.map((n, i) => {
    const x = (i - (BARS - 1) / 2) / (BARS / 2);
    const peak = Math.exp(-(x * x) * 9);
    const sorted = 0.25 + (i / BARS) * 0.5;
    const t = step / 3;
    if (step <= 1) return n * (1 - t * 1.5) + sorted * t * 1.5;
    return sorted * (1 - (t - 0.33) * 1.5) + (0.12 + peak * 0.88) * ((t - 0.33) * 1.5);
  });
  return (
    <div className="flex h-14 items-end gap-[3px]" aria-hidden="true">
      {heights.map((h, i) => (
        <motion.span
          key={i}
          className="w-[5px] rounded-full bg-signal/70"
          animate={{ height: `${Math.max(0.06, Math.min(1, h)) * 100}%`, opacity: 0.35 + Math.min(1, h) * 0.65 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: i * 0.008 }}
        />
      ))}
    </div>
  );
}

export function Signal() {
  const ref = useRef<HTMLElement>(null);
  const [step, setStep] = useState(0);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const railWidth = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  useMotionValueEvent(scrollYProgress, "change", (v) => {
    if (v <= 0 || v >= 1) return; // outside — other sections steer the scene
    setScene(Math.min(3, v * 3.3), 1);
    setStep(Math.min(3, Math.floor(v * 4)));
  });

  const jumpTo = (i: number) => {
    const el = ref.current;
    if (!el) return;
    const top = el.offsetTop + (el.offsetHeight - window.innerHeight) * ((i + 0.5) / 4);
    window.scrollTo({ top, behavior: "smooth" });
  };

  const s = signalSteps[step];

  return (
    <section id="signal" ref={ref} className="relative h-[220vh]" aria-label="Signal: how I approach data (illustrative)">
      <div className="sticky top-0 flex h-[100svh] flex-col justify-between overflow-hidden px-5 pt-24 pb-8 md:px-10 md:pt-28 md:pb-10">
        <div className="mx-auto w-full max-w-[1600px]">
          <p className="label text-signal">Signal</p>
          <p className="label mt-2 max-w-xs leading-relaxed text-mist normal-case tracking-[0.12em]">
            Illustrative: how I approach data. Not a literal pipeline.
          </p>
        </div>

        {/* Readout panel */}
        <div className="mx-auto flex w-full max-w-[1600px] justify-end">
          <div className="w-full max-w-md rounded-[1.75rem] border border-line bg-navy/45 p-6 backdrop-blur-md md:p-8">
            <div className="mb-6 flex items-center justify-between">
              <span className="label text-mist">Readout</span>
              <span className="label tabular-nums text-signal">
                {String(step + 1).padStart(2, "0")}
                <span className="text-mist"> / 04</span>
              </span>
            </div>
            <AnimatePresence mode="wait">
              <motion.div
                key={s.key}
                initial={{ opacity: 0, y: 14, filter: "blur(6px)" }}
                animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                exit={{ opacity: 0, y: -10, filter: "blur(6px)" }}
                transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              >
                <h3 className="display glow mb-4 text-7xl md:text-8xl">{s.title}</h3>
                <p className="text-lg leading-relaxed text-ink/85">{s.text}</p>
              </motion.div>
            </AnimatePresence>
            <div className="mt-8 border-t border-line pt-5">
              <Meter step={step} />
              <div className="label mt-2 flex justify-between text-[10px] text-mist">
                <span>Noise</span>
                <span>Signal</span>
              </div>
            </div>
          </div>
        </div>

        {/* Rail */}
        <div className="mx-auto w-full max-w-[1600px]">
          <div className="relative h-px w-full bg-line">
            <motion.div style={{ width: railWidth }} className="absolute inset-y-0 left-0 bg-signal shadow-[0_0_12px_var(--signal)]" />
          </div>
          <ol className="mt-4 grid grid-cols-4">
            {signalSteps.map((st, i) => (
              <li key={st.key}>
                <button
                  onClick={() => jumpTo(i)}
                  className={`label flex items-center gap-2 transition-colors ${i === step ? "text-ink" : "text-mist hover:text-ink"}`}
                >
                  <span
                    className={`size-1.5 rounded-full transition-all duration-500 ${
                      i <= step ? "bg-signal shadow-[0_0_8px_var(--signal)]" : "bg-mist/40"
                    }`}
                  />
                  {st.title}
                </button>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
