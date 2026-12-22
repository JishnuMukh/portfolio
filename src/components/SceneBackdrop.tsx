"use client";

import { useEffect, useRef, useState } from "react";
import { useMotionPref } from "./MotionProvider";
import type { FieldHandle } from "@/lib/signalField";

/**
 * Fixed, full-screen backdrop behind every page.
 * A CSS gradient is always there; the WebGL field loads after the page is
 * idle and fades in on top. Without WebGL, the gradient is all you see.
 */
export function SceneBackdrop() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const fieldRef = useRef<FieldHandle | null>(null);
  const [ready, setReady] = useState(false);
  const { motionOn } = useMotionPref();
  const motionRef = useRef(motionOn);

  useEffect(() => {
    let cancelled = false;

    const boot = async () => {
      const { createField } = await import("@/lib/signalField");
      if (cancelled || !canvasRef.current) return;
      const mobile = window.matchMedia("(max-width: 768px), (pointer: coarse)").matches;
      fieldRef.current = createField(canvasRef.current, { mobile, motion: motionRef.current });
      if (fieldRef.current) setReady(true);
    };

    const whenIdle = () => {
      const ric = (window as Window & { requestIdleCallback?: (cb: () => void, o?: { timeout: number }) => number })
        .requestIdleCallback;
      if (ric) ric(boot, { timeout: 1500 });
      else setTimeout(boot, 200);
    };

    if (document.readyState === "complete") whenIdle();
    else window.addEventListener("load", whenIdle, { once: true });

    return () => {
      cancelled = true;
      window.removeEventListener("load", whenIdle);
      fieldRef.current?.dispose();
      fieldRef.current = null;
    };
  }, []);

  useEffect(() => {
    motionRef.current = motionOn;
    fieldRef.current?.setMotion(motionOn);
  }, [motionOn]);

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10">
      <div className="scene-fallback absolute inset-0" />
      <canvas
        ref={canvasRef}
        className={`absolute inset-0 h-full w-full transition-opacity duration-[1600ms] ${ready ? "opacity-100" : "opacity-0"}`}
      />
      {/* Vignette keeps edges deep and type readable */}
      <div className="absolute inset-0 bg-[radial-gradient(120%_90%_at_50%_45%,transparent_55%,rgba(5,9,18,0.85)_100%)]" />
    </div>
  );
}
