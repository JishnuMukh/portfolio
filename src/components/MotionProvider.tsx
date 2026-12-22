"use client";

import { createContext, useCallback, useContext, useEffect, useState } from "react";
import { MotionConfig } from "framer-motion";

type MotionCtx = { motionOn: boolean; toggleMotion: () => void };

const Ctx = createContext<MotionCtx>({ motionOn: true, toggleMotion: () => {} });

export const useMotionPref = () => useContext(Ctx);

const KEY = "jm-motion";

/**
 * Site-wide "Motion on/off" switch. Defaults to the visitor's
 * prefers-reduced-motion setting; a manual choice is remembered.
 */
export function MotionProvider({ children }: { children: React.ReactNode }) {
  const [motionOn, setMotionOn] = useState(true);

  useEffect(() => {
    const saved = localStorage.getItem(KEY);
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    // eslint-disable-next-line react-hooks/set-state-in-effect -- read browser-only preferences after hydration
    setMotionOn(saved ? saved === "on" : !reduced);
  }, []);

  useEffect(() => {
    document.documentElement.dataset.motion = motionOn ? "on" : "off";
  }, [motionOn]);

  const toggleMotion = useCallback(() => {
    setMotionOn((on) => {
      localStorage.setItem(KEY, on ? "off" : "on");
      return !on;
    });
  }, []);

  return (
    <Ctx.Provider value={{ motionOn, toggleMotion }}>
      <MotionConfig reducedMotion={motionOn ? "user" : "always"}>{children}</MotionConfig>
    </Ctx.Provider>
  );
}
