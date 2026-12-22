import { ArrowDownToLine } from "lucide-react";
import { profile } from "@/data/portfolio";
import { asset } from "@/lib/asset";

type Props = { variant?: "solid" | "ghost" | "compact"; className?: string };

/** "Download résumé (PDF)" — the same file everywhere: /public/resume.pdf */
export function ResumeButton({ variant = "ghost", className = "" }: Props) {
  const styles = {
    solid: "bg-ink text-midnight hover:bg-signal px-6 py-3.5 text-sm",
    ghost: "border border-line text-ink hover:border-signal/50 hover:bg-signal/[0.06] px-6 py-3.5 text-sm",
    compact: "border border-line text-ink hover:border-signal/50 hover:bg-signal/[0.06] px-4 py-2 text-xs",
  }[variant];

  return (
    <a
      href={asset(profile.resumeUrl)}
      download="Jishnu_Mukherjee_Resume.pdf"
      className={`group inline-flex items-center gap-2 rounded-full font-medium transition-all duration-300 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-signal ${styles} ${className}`}
    >
      <ArrowDownToLine className="size-4 transition-transform duration-300 group-hover:translate-y-0.5" />
      {variant === "compact" ? "Résumé (PDF)" : "Download résumé (PDF)"}
    </a>
  );
}
