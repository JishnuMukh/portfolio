"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { navLinks, profile } from "@/data/portfolio";
import { useMotionPref } from "./MotionProvider";
import { ResumeButton } from "./ResumeButton";
import { SocialLinks } from "./SocialLinks";

function MotionToggle({ className = "" }: { className?: string }) {
  const { motionOn, toggleMotion } = useMotionPref();
  return (
    <button
      onClick={toggleMotion}
      aria-pressed={!motionOn}
      className={`label inline-flex items-center gap-2 rounded-full px-3 py-2 text-mist transition-colors hover:text-ink ${className}`}
    >
      <span className={`size-1.5 rounded-full transition-colors ${motionOn ? "bg-signal shadow-[0_0_8px_var(--signal)]" : "bg-mist/40"}`} />
      Motion {motionOn ? "on" : "off"}
    </button>
  );
}

export function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("");
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Track which section is in the middle of the screen (home page only)
  useEffect(() => {
    if (pathname !== "/") return;
    const ids = navLinks.map((l) => l.href.split("#")[1]);
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-50% 0px -50% 0px" },
    );
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <div
        className={`absolute inset-0 -z-10 bg-gradient-to-b from-midnight/90 to-midnight/0 backdrop-blur-[2px] transition-opacity duration-700 ${
          scrolled || open ? "opacity-100" : "opacity-0"
        }`}
      />
      <div className="mx-auto flex max-w-[1600px] items-center justify-between gap-4 px-5 py-4 md:px-10 md:py-5">
        <Link href="/" className="group flex items-center gap-3">
          <span aria-hidden="true" className="display grid size-9 place-items-center rounded-full border border-line text-lg leading-none transition-colors group-hover:border-signal/60">
            JM
          </span>
          <span className="label text-ink/90 max-sm:sr-only">{profile.name}</span>
          <span className="sr-only">, home</span>
        </Link>

        <nav aria-label="Primary" className="hidden lg:block">
          <ul className="flex items-center gap-8">
            {navLinks.map((l) => {
              const id = l.href.split("#")[1];
              const isActive = pathname === "/" && active === id;
              return (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    className={`label group relative py-2 transition-colors ${isActive ? "text-ink" : "text-mist hover:text-ink"}`}
                  >
                    {l.label}
                    <span
                      className={`absolute -bottom-0.5 left-0 h-px bg-signal transition-all duration-500 ${
                        isActive ? "w-full" : "w-0 group-hover:w-full"
                      }`}
                    />
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="flex items-center gap-1 md:gap-2">
          <MotionToggle className="max-md:hidden" />
          <SocialLinks />
          <ResumeButton variant="compact" className="ml-1 max-sm:hidden" />
          <button
            onClick={() => setOpen((o) => !o)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            className="label ml-1 rounded-full border border-line px-4 py-2 text-ink lg:hidden"
          >
            {open ? "Close" : "Menu"}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
            className="fixed inset-0 -z-20 flex flex-col justify-between bg-midnight/95 px-6 pt-28 pb-10 backdrop-blur-xl lg:hidden"
          >
            <ul className="space-y-1">
              {navLinks.map((l, i) => (
                <motion.li
                  key={l.href}
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.06 * i + 0.1, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                >
                  <Link href={l.href} onClick={() => setOpen(false)} className="flex items-baseline gap-4 py-1">
                    <span className="label text-signal">0{i + 1}</span>
                    <span className="display text-6xl">{l.label}</span>
                  </Link>
                </motion.li>
              ))}
            </ul>
            <div className="space-y-5">
              <ResumeButton variant="ghost" className="w-full justify-center" />
              <div className="flex items-center justify-between">
                <SocialLinks size="lg" />
                <MotionToggle />
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
