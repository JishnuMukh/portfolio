"use client";

import { useEffect, type RefObject } from "react";
import { setScene } from "./sceneState";

/** When this section crosses the middle of the screen, steer the 3D field. */
export function useSceneSection(ref: RefObject<HTMLElement | null>, stage: number, intensity = 1) {
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setScene(stage, intensity);
      },
      { rootMargin: "-48% 0px -48% 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [ref, stage, intensity]);
}
