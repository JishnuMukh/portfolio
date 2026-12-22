"use client";

import { useRef, useState } from "react";
import { Check, Copy } from "lucide-react";
import { profile } from "@/data/portfolio";
import { useSceneSection } from "@/lib/useSceneSection";
import { Reveal } from "@/components/ui/Reveal";
import { ResumeButton } from "@/components/ResumeButton";
import { SocialLinks } from "@/components/SocialLinks";

const field =
  "w-full border-b border-line bg-transparent px-0 py-4 text-lg text-ink placeholder:text-mist/60 outline-none transition-colors focus:border-signal";

export function Contact() {
  const ref = useRef<HTMLElement>(null);
  useSceneSection(ref, 3, 1);
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  };

  /** No backend: opens the visitor's email app with the message filled in. */
  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const d = new FormData(e.currentTarget);
    const name = String(d.get("name") ?? "");
    const email = String(d.get("email") ?? "");
    const message = String(d.get("message") ?? "");
    const subject = encodeURIComponent(`Portfolio inquiry from ${name}`);
    const body = encodeURIComponent(`${message}\n\n— ${name} (${email})`);
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
  };

  return (
    <section id="contact" ref={ref} className="relative flex min-h-[100svh] flex-col justify-center px-5 py-32 md:px-10">
      <div className="mx-auto w-full max-w-[1600px]">
        <Reveal>
          <p className="label mb-6 text-signal">Contact</p>
          <h2 className="display glow text-[clamp(5rem,19vw,19rem)]">Let&apos;s talk</h2>
        </Reveal>

        <div className="mt-12 grid gap-16 lg:grid-cols-[1.2fr_1fr] lg:gap-24">
          <Reveal delay={0.1}>
            <p className="mb-10 max-w-xl text-xl leading-relaxed text-ink/85">
              Hiring for an AI, data, software, or BI internship, or a junior AI implementation or technical support role?
              I&apos;d love to hear from you.
            </p>

            <div className="mb-10">
              <p className="label mb-3 text-mist">Email</p>
              <div className="flex flex-wrap items-center gap-4">
                <a
                  href={`mailto:${profile.email}`}
                  className="text-2xl font-light break-all underline decoration-line underline-offset-8 transition-colors hover:text-signal hover:decoration-signal md:text-3xl"
                >
                  {profile.email}
                </a>
                <button
                  onClick={copy}
                  className="label inline-flex items-center gap-2 rounded-full border border-line px-3 py-2 text-mist transition-colors hover:text-ink"
                  aria-label="Copy email address"
                >
                  {copied ? <Check className="size-3.5 text-signal" /> : <Copy className="size-3.5" />}
                  {copied ? "Copied" : "Copy"}
                </button>
              </div>
            </div>

            <div className="flex flex-wrap gap-3">
              <ResumeButton variant="solid" />
              <SocialLinks withLabels size="sm" className="flex-wrap gap-3" />
            </div>
          </Reveal>

          <Reveal delay={0.2}>
            <form onSubmit={onSubmit} className="space-y-2 rounded-[1.75rem] border border-line bg-navy/40 p-6 backdrop-blur-md md:p-8">
              <p className="label mb-2 text-mist">Or send a message</p>
              {/* suppressHydrationWarning: Chrome's autofill can stamp extra attributes
                  (e.g. autofill-prediction) onto these fields before React hydrates. */}
              <label className="block">
                <span className="sr-only">Name</span>
                <input suppressHydrationWarning name="name" required placeholder="Your name" autoComplete="name" className={field} />
              </label>
              <label className="block">
                <span className="sr-only">Email</span>
                <input suppressHydrationWarning name="email" type="email" required placeholder="Your email" autoComplete="email" className={field} />
              </label>
              <label className="block">
                <span className="sr-only">Message</span>
                <textarea suppressHydrationWarning name="message" required rows={4} placeholder="What are you hiring for?" className={`${field} resize-none`} />
              </label>
              <div className="pt-6">
                <button
                  type="submit"
                  className="group inline-flex items-center gap-2 rounded-full bg-ink px-6 py-3.5 text-sm font-medium text-midnight transition-all duration-300 hover:bg-signal"
                >
                  Send message
                  <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
                </button>
              </div>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
