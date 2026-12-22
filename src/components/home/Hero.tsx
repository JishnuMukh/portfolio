"use client";

import { useRef } from "react";
import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";
import { profile } from "@/data/portfolio";
import { useSceneSection } from "@/lib/useSceneSection";
import { ResumeButton } from "@/components/ResumeButton";

const ease = [0.22, 1, 0.36, 1] as const;

/** Each letter rises out of a mask, staggered. */
function MaskedWord({ word, delay }: { word: string; delay: number }) {
  return (
    <span className="block overflow-hidden pb-[0.04em]" aria-hidden="true">
      {word.split("").map((ch, i) => (
        <motion.span
          key={i}
          className="inline-block"
          initial={{ y: "105%" }}
          animate={{ y: "0%" }}
          transition={{ duration: 1.1, delay: delay + i * 0.035, ease }}
        >
          {ch}
        </motion.span>
      ))}
    </span>
  );
}

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  useSceneSection(ref, 0, 1);

  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const nameY = useTransform(scrollYProgress, [0, 1], ["0%", "-18%"]);
  const fade = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  const words = profile.headline.replace(".", "").split(" ");
  const last = words.pop();

  return (
    <section ref={ref} className="relative flex min-h-[100svh] flex-col justify-end overflow-hidden px-5 pt-28 pb-10 md:px-10 md:pb-14">
      <motion.div style={{ opacity: fade }} className="mx-auto w-full max-w-[1600px]">
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2, duration: 1 }}
          className="label mb-6 flex flex-col gap-1.5 text-mist sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-3 md:mb-8"
        >
          <span className="text-signal">Signal from noise</span>
          <span className="h-px w-8 bg-line max-sm:hidden" />
          <span>{profile.role}</span>
          <span className="h-px w-8 bg-line max-sm:hidden" />
          <span className="text-ink">{profile.seeking}</span>
          <span className="h-px w-8 bg-line max-sm:hidden" />
          <span>{profile.location}</span>
        </motion.p>

        <motion.h1 style={{ y: nameY }} className="display text-[clamp(4.6rem,17vw,17rem)]">
          <span className="sr-only">{profile.name}</span>
          <MaskedWord word={profile.firstName} delay={0.25} />
          <MaskedWord word={profile.lastName} delay={0.4} />
        </motion.h1>

        <div className="mt-8 grid gap-8 md:mt-12 lg:grid-cols-[1.1fr_1fr] lg:items-end lg:gap-16">
          <motion.p
            initial={{ opacity: 0, y: 20, filter: "blur(6px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            transition={{ delay: 1.0, duration: 1.1, ease }}
            className="max-w-2xl text-3xl leading-[1.15] font-light tracking-tight text-balance md:text-[2.6rem]"
          >
            {words.join(" ")} <span className="text-signal glow">{last}.</span>
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.2, duration: 1, ease }}
            className="max-w-xl lg:justify-self-end"
          >
            <p className="mb-7 leading-relaxed text-mist">{profile.intro}</p>
            <div className="flex flex-wrap gap-3">
              <Link
                href="/#work"
                className="group inline-flex items-center gap-2 rounded-full bg-ink px-6 py-3.5 text-sm font-medium text-midnight transition-all duration-300 hover:bg-signal"
              >
                See the work
                <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
              </Link>
              <ResumeButton variant="ghost" />
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.8, duration: 1 }}
          className="mt-12 flex items-center gap-4 md:mt-16"
        >
          <span className="relative h-10 w-px overflow-hidden bg-line">
            <motion.span
              className="absolute inset-x-0 top-0 h-1/2 bg-signal"
              animate={{ y: ["-100%", "200%"] }}
              transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
            />
          </span>
          <span className="label text-mist">Scroll: selected work</span>
        </motion.div>
      </motion.div>
    </section>
  );
}
